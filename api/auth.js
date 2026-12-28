const {pool,send,currentUser,setSession,clearSession,token}=require("../lib/server"),bcrypt=require("bcryptjs"),crypto=require("crypto");
module.exports=async(req,res)=>{try{
if(req.method==="GET")return send(res,200,{user:await currentUser(req)});
if(req.method!=="POST")return send(res,405,{error:"Method not allowed"});
const {action,email,password,name}=req.body||{};
if(action==="logout"){const t=token(req);if(t){const h=crypto.createHash("sha256").update(t).digest("hex");await pool.query("DELETE FROM app_sessions WHERE token_hash=$1",[h])}clearSession(res);return send(res,200,{ok:true})}
if(!email||!/^\S+@\S+\.\S+$/.test(email)||!password||password.length<10)return send(res,400,{error:"Enter a valid email and a password of at least 10 characters."});
let u;
if(action==="register"){if(!name||name.trim().length<2)return send(res,400,{error:"Enter your name."});try{const h=await bcrypt.hash(password,12);const q=await pool.query("INSERT INTO app_users(email,password_hash,display_name) VALUES($1,$2,$3) RETURNING id,email,display_name",[email.toLowerCase().trim(),h,name.trim()]);u=q.rows[0]}catch(e){if(e.code==="23505")return send(res,409,{error:"Account already exists."});throw e}}
else if(action==="login"){const q=await pool.query("SELECT id,email,display_name,password_hash FROM app_users WHERE email=$1",[email.toLowerCase().trim()]);if(!q.rows[0]||!(await bcrypt.compare(password,q.rows[0].password_hash)))return send(res,401,{error:"Email or password is incorrect."});u=q.rows[0]}else return send(res,400,{error:"Unknown action"});
const t=crypto.randomBytes(32).toString("hex"),h=crypto.createHash("sha256").update(t).digest("hex");await pool.query("INSERT INTO app_sessions(token_hash,user_id,expires_at) VALUES($1,$2,NOW()+INTERVAL '14 days')",[h,u.id]);setSession(res,t);delete u.password_hash;return send(res,200,{user:u})
}catch(e){console.error(e);return send(res,500,{error:"Authentication service unavailable."})}};
