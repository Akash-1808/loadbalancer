const { roundRobin, leastConnection } = require("./libs/strategy")
const servers = require("./configs/servers")

const http = require("http")
const httpProxy= require("http-proxy")

const proxy = httpProxy.createServer();

const STRATERGY = "roundRobin"

const server = http.createServer((req,res)=>{
    
    const selected = STRATERGY == "roundRobin" ? roundRobin(servers) : leastConnection(servers)

    selected.activeConnection++
    
    proxy.web(req,res,{target:`http://${selected.host}:${selected.port}`})
    res.on("finish",()=>{
        selected.activeConnection--;
    })
    console.log(`Request served by ${selected.host}:${selected.port}`)
    
})

server.listen(8000,()=>{console.log("Load balancer running on port 8000")})


