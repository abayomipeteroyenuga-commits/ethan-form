const {Pool}=require("pg"),crypto=require("crypto");
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==="false"?false:{rejectUnauthorized:false},max:5});
function send(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data))}
function token(req){const c=req.headers.cookie||"";const p=c.split(";").map(x=>x.trim()).find(x=>x.startsWith("ethan_form_session="));return p?decodeURIComponent(p.split("=").slice(1).join("=")):null}
async function currentUser(req){const t=token(req);if(!t)return null;const h=crypto.createHash("sha256").update(t).digest("hex");const q=await pool.query("SELECT u.id,u.email,u.display_name FROM app_sessions s JOIN app_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>NOW()",[h]);return q.rows[0]||null}
async function requireUser(req,res){const u=await currentUser(req);if(!u)send(res,401,{error:"Please sign in to continue."});return u}
function setSession(res,t){res.setHeader("Set-Cookie",`ethan_form_session=${encodeURIComponent(t)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=1209600`)}
function clearSession(res){res.setHeader("Set-Cookie","ethan_form_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0")}
module.exports={pool,send,currentUser,requireUser,setSession,clearSession,token};
