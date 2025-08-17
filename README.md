# Load Balancer

A simple HTTP load balancer built with Node.js that supports multiple load balancing strategies.

## Features

- **Round Robin Load Balancing**: Distributes requests evenly across all available servers
- **Least Connection Load Balancing**: Routes requests to the server with the fewest active connections
- **Configurable Server Pool**: Easy to add or remove backend servers
- **Real-time Connection Tracking**: Monitors active connections for each server
- **HTTP Proxy Support**: Uses http-proxy for seamless request forwarding

## Project Structure

```
loadBalancer/
├── configs/
│   └── servers.js          # Server configuration
├── libs/
│   └── strategy.js         # Load balancing strategies
├── loadBalancer.js         # Main load balancer server
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

### Server Configuration (`configs/servers.js`)

Configure your backend servers in the `configs/servers.js` file:

```javascript
module.exports = [
    { host: "localhost", port: 3000, activeConnection: 0 },
    { host: "localhost", port: 3001, activeConnection: 0 },
    { host: "localhost", port: 3002, activeConnection: 0 },
]
```

### Load Balancing Strategy

The load balancer supports two strategies:

1. **Round Robin** (default): Distributes requests sequentially across servers
2. **Least Connection**: Routes to the server with the fewest active connections

To change the strategy, modify the `STRATERGY` variable in `loadBalancer.js`:

```javascript
const STRATERGY = "roundRobin"  // or "leastConnection"
```

## Usage

### Starting the Load Balancer

```bash
node loadBalancer.js
```

The load balancer will start on port 8000 by default.

### Testing the Load Balancer

1. Start your backend servers on the configured ports (3000, 3001, 3002)
2. Send requests to `http://localhost:8000`
3. The load balancer will distribute requests according to the selected strategy

### Example Request

```bash
curl http://localhost:8000/api/data
```

## Load Balancing Strategies

### Round Robin

- Distributes requests sequentially across all available servers
- Simple and predictable distribution
- Good for servers with similar capabilities

### Least Connection

- Routes requests to the server with the fewest active connections
- Better for servers with varying processing capabilities
- Helps prevent server overload

## Dependencies

- **http-proxy**: For HTTP request proxying
- **http-server**: For serving static files (optional)

## API Endpoints

The load balancer acts as a reverse proxy, forwarding all requests to the configured backend servers. No specific API endpoints are exposed by the load balancer itself.

## Monitoring

The load balancer provides console output showing:
- Which server handled each request
- Active connection counts for each server

## Error Handling

- The load balancer will continue to function even if some backend servers are down
- Failed requests are logged to the console
- Connection tracking is maintained for proper load distribution

## Customization

### Adding New Load Balancing Strategies

1. Create a new function in `libs/strategy.js`
2. Export it in the module.exports object
3. Update the strategy selection logic in `loadBalancer.js`

### Modifying Server Configuration

- Add or remove servers in `configs/servers.js`
- Update host names and ports as needed
- The load balancer will automatically detect changes on restart

## Troubleshooting

### Common Issues

1. **"roundRobin is not a function"**: Check that the strategy functions are properly exported
2. **Connection refused**: Ensure backend servers are running on the configured ports
3. **Port already in use**: Change the load balancer port in `loadBalancer.js`

### Debug Mode

Add console.log statements in the strategy functions to debug load balancing decisions:

```javascript
function roundRobin(servers) {
    console.log('Round Robin Index:', roundRobinIndex);
    // ... rest of function
}
```

## License

ISC License

## Contributing

Feel free to submit issues and enhancement requests!
