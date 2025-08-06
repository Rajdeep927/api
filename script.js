document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById('scan-results');
  container.innerHTML = "<p class='text-center text-yellow-400'>Scanning simulated network...</p>";

  // Dummy frontend-only data (simulate network scan)
  const simulatedDevices = [
    {
      ip: '192.168.1.5',
      ports: [80, 443],
      protocols: ['HTTP', 'HTTPS'],
      vulnerabilities: 'HTTP open without redirect'
    },
    {
      ip: '192.168.1.15',
      ports: [21],
      protocols: ['FTP'],
      vulnerabilities: 'FTP transmits in plaintext'
    },
    {
      ip: '192.168.1.20',
      ports: [],
      protocols: [],
      vulnerabilities: 'No open services'
    }
  ];

  setTimeout(() => {
    container.innerHTML = ""; // clear loading

    simulatedDevices.forEach(device => {
      const div = document.createElement('div');
      div.className = "p-4 bg-gray-800 rounded shadow-md";

      div.innerHTML = `
        <p><strong>📍 IP:</strong> ${device.ip}</p>
        <p><strong>📡 Open Ports:</strong> ${device.ports.length ? device.ports.join(', ') : 'None'}</p>
        <p><strong>📦 Protocols:</strong> ${device.protocols.length ? device.protocols.join(', ') : 'Unknown'}</p>
        <p><strong>⚠️ Vulnerabilities:</strong> ${device.vulnerabilities || 'None detected'}</p>
      `;
      container.appendChild(div);
    });
  }, 1000); // simulate scan delay
});
