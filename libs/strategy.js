
const servers = require("../configs/servers")

let roundRobinIndex = 0

function roundRobin(servers){

    const server = servers[roundRobinIndex]

    roundRobinIndex = (roundRobinIndex + 1) % servers.length

    return server

}

function leastConnection(servers){

    return servers.reduce((prev,curr)=>{
        return curr.activeConnection < prev.activeConnection ? curr : prev
    })
}

module.exports = {
    roundRobin,
    leastConnection
}