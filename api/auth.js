const { pool, send, currentUser, setSession, clearSession, token } = require("../lib/server");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
module.exports = async (req,res) => {
  try {
    if(req.method==="GET") return send(res,200,{user:await currentUser(req)});
    if(req.method!=="POST") return send(res,405,{error:"Method not allowed"});
    const {action,email,password,name}=req.body||{};
    if(action==="logout"){const raw=token(req);if(raw){const h=crypto.createHash("sha256").update(raw).digest("hex");await pool.query("DELETE FROM app_sessions WHERE token_hash=$1",[h]);}clearSession(res);return send(res,200,{ok:true});}
    if(!email||!/^\S+@\S+\.\S+$/.test(email)||!password||password.length<10)return send(res,400,{error:"Enter a valid email and password of at least 10 characters."});
    let user;
    if(action==="register"){if(!name||name.trim().length<2)return send(res,400,{error:"Enter your name."});const hash=await bcrypt.hash(password,12);try{const q=await pool.query("INSERT INTO app_users(email,password_hash,display_name) VALUES($1,$2,$3) RETURNING id,email,display_name",[email.toLowerCase().trim(),hash,name.trim()]);user=q.rows[0];}catch(e){if(e.code==="23505")return send(res,409,{error:"Account already exists"});throw e;}}
    else if(action==="login"){const q=await pool.query("SELECT id,email,display_name,password_hash FROM app_users WHERE email=$1",[email.toLowerCase().trim()]);if(!q.rows[0]||!(await bcrypt.compare(password,q.rows[0].password_hash)))return send(res,401,{error:"Email or password is incorrect"});user=q.rows[0];}
    else return send(res,400,{error:"Unknown account action"});
    const session=crypto.randomBytes(32).toString("hex"),hash=crypto.createHash("sha256").update(session).digest("hex");
    await pool.query("INSERT INTO app_sessions(token_hash,user_id,expires_at) VALUES($1,$2,NOW()+INTERVAL '14 days')",[hash,user.id]);setSession(res,session);delete user.password_hash;return send(res,200,{user});
  }catch(e){console.error(e);return send(res,500,{error:"Authentication service unavailable"});}
};