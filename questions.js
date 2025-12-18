const QUESTIONS = [
  {
    "question": "What is the primary purpose of data communication?",
    "options": [
      "A. To store data", 
      "B. To exchange data between devices", 
      "C. To encrypt information", 
      "D. o format messages" 
    ],
    "answer": "B"
  },
  {
    "question": "Which component of data communication defines the rules for data exchange?",
    "options": [
      "A. Sender",
      "B. Receiver",
      "C. Protocol",
      "D. Medium"
    ],
    "answer": "C"
  },
  {
    "question": "Which OSI layer is responsible for bit-level transmission?",
    "options": [
      "A. Physical",
      "B. Data Link",
      "C. Network",
      "D. Transport"
    ],
    "answer": "A"
  },
  {
    "question": "Which OSI layer handles logical addressing such as IP addresses?",
    "options": [
      "A. Data Link",
      "B. Transport",
      "C. Session",
      "D. Network"
    ],
    "answer": "D"
  },
  {
    "question": "Which protocol is used to send email?",
    "options": [
      "A. FTP",
      "B. Router",
      "C. Switch",
      "D. Firewall"
    ],
    "answer": "B"
  },
  {
    "question": "What transmission medium uses light to send data?",
    "options": [
      "A. Twisted pair",
      "B. Coaxial cable",
      "C. Fiber optic",
      "D. Radio wave"
    ],
    "answer": "C"
  },
  {
    "question": "Which topology uses a central connecting device?",
    "options": [
      "A. Bus",
      "B. Ring",
      "C. Mesh",
      "D. Star"
    ],
    "answer": "D"
  },
  {
    "question": "Which OSI layer ensures reliable data transfer?",
    "options": [
      "A. Network",
      "B. Transport",
      "C. Session",
      "D. Presentation"
    ],
    "answer": "B"
  },
  {
    "question": "Which protocol translates domain names into IP addresses?",
    "options": [
      "A. DNS",
      "B. DHCP",
      "C. HTTP",
      "D. FTP"
    ],
    "answer": "A"
  },
  {
    "question": "Which device filters traffic based on IP addresses?",
    "options": [
      "A. Hub",
      "B. Switch",
      "C. Router",
      "D. Repeater"
    ],
    "answer": "C"
  },
  {
    "question": "Which transmission medium is most immune to electromagnetic interference?",
    "options": [
      "A. UTP",
      "B. STP",
      "C. Coaxial",
      "D. Fiber optic"
    ],
    "answer": "D"
  },
  {
    "question": "Which TCP/IP layer corresponds to the OSI Network layer?",
    "options": [
      "A. Application",
      "B. Internet",
      "C. Transport",
      "D. Network Access"
    ],
    "answer": "B"
  },
  {
    "question": "What is the function of a firewall?",
    "options": [
      "A. Control network access",
      "B. Increase bandwidth",
      "C. Convert signals",
      "D. Store user data"
    ],
    "answer": "A"
  },
  {
    "question": "Which protocol automatically assigns IP addresses?",
    "options": [
      "A. DNS",
      "B. ARP",
      "C. DHCP",
      "D. ICMP"
    ],
    "answer": "C"
  },
  {
    "question": "Which topology provides the highest fault tolerance?",
    "options": [
      "A. Star",
      "B. Mesh",
      "C. Bus",
      "D. Ring"
    ],
    "answer": "B"
  },
  {
    "question": "Which layer handles encryption and compression?",
    "options": [
      "A. Session",
      "B. Transport",
      "C. Application",
      "D. Presentation"
    ],
    "answer": "D"
  },
  {
    "question": "Which address is burned into a network interface card (NIC)?",
    "options": [
      "A. MAC address",
      "B. IP address",
      "C. Port number",
      "D. Hostname"
    ],
    "answer": "A"
  },
  {
    "question": "Which protocol is used to test connectivity?",
    "options": [
      "A. FTP",
      "B. SMTP",
      "C. ICMP",
      "D. HTTP"
    ],
    "answer": "C"
  },
  {
    "question": "Which device operates at both Layer 2 and Layer 3?",
    "options": [
      "A. Hub",
      "B. Multilayer switch",
      "C. Repeater",
      "D. Bridge"
    ],
    "answer": "B"
  },
  {
    "question": "What type of transmission sends data in one direction only?",
    "options": [
      "A. Simplex",
      "B. Half-duplex",
      "C. Full-duplex",
      "D. Broadcast"
    ],
    "answer": "A"
  },
  {
    "question": "Which cable category supports Gigabit Ethernet?",
    "options": [
      "A. Cat 3",
      "B. Cat 4",
      "C. Cat 5",
      "D. Cat 5e"
    ],
    "answer": "D"
  },
  {
    "question": "Which OSI layer manages dialog control?",
    "options": [
      "A. Application",
      "B. Transport",
      "C. Session",
      "D. Presentation"
    ],
    "answer": "C"
  },
  {
    "question": "Which network device breaks collision domains?",
    "options": [
      "A. Hub",
      "B. Switch",
      "C. Repeater",
      "D. Modem"
    ],
    "answer": "B"
  },
  {
    "question": "Which protocol is used for secure web communication?",
    "options": [
      "A. HTTPS",
      "B. HTTP",
      "C. FTP",
      "D. Telnet"
    ],
    "answer": "A"
  },
  {
    "question": "Which topology requires the most cabling?",
    "options": [
      "A. Bus",
      "B. Ring",
      "C. Star",
      "D. Mesh"
    ],
    "answer": "D"
  },
  {
    "question": "Which layer is responsible for framing?",
    "options": [
      "A. Physical",
      "B. Data Link",
      "C. Network",
      "D. Transport"
    ],
    "answer": "B"
  },
  {
    "question": "What device regenerates signals to extend distance?",
    "options": [
      "A. Router",
      "B. Switch",
      "C. Repeater",
      "D. Firewall"
    ],
    "answer": "C"
  },
  {
    "question": "Which protocol resolves IP addresses to MAC addresses?",
    "options": [
      "A. ARP",
      "B. DNS",
      "C. DHCP",
      "D. SNMP"
    ],
    "answer": "A"
  },
  {
    "question": "Which transmission medium uses radio frequency?",
    "options": [
      "A. Fiber optic",
      "B. Coaxial",
      "C. Twisted pair",
      "D. Wireless"
    ],
    "answer": "D"
  },
  {
    "question": "Which OSI layer is closest to the end user?",
    "options": [
      "A. Presentation",
      "B. Application",
      "C. Session",
      "D. Transport"
    ],
    "answer": "B"
  },
  {
    "question": "Which network type covers a large geographic area?",
    "options": [
      "A. LAN",
      "B. MAN",
      "C. WAN",
      "D. PAN"
    ],
    "answer": "C"
  },
  {
    "question": "Which protocol manages network devices?",
    "options": [
      "A. SNMP",
      "B. FTP",
      "C. HTTP",
      "D. SMTP"
    ],
    "answer": "A"
  },
  {
    "question": "Which device connects different networks together?",
    "options": [
      "A. Hub",
      "B. Switch",
      "C. Bridge",
      "D. Router"
    ],
    "answer": "D"
  },
  {
    "question": "Which address uniquely identifies a device globally?",
    "options": [
      "A. IP address",
      "B. MAC address",
      "C. Port number",
      "D. URL"
    ],
    "answer": "B"
  },
  {
    "question": "Which TCP feature ensures correct data order?",
    "options": [
      "A. Flow control",
      "B. Congestion control",
      "C. Sequencing",
      "D. Fragmentation"
    ],
    "answer": "C"
  },
  {
    "question": "Which OSI layer segments data?",
    "options": [
      "A. Transport",
      "B. Network",
      "C. Data Link",
      "D. Physical"
    ],
    "answer": "A"
  },
  {
    "question": "Which topology has no single point of failure?",
    "options": [
      "A. Star",
      "B. Bus",
      "C. Ring",
      "D. Mesh"
    ],
    "answer": "D"
  },
  {
    "question": "Which protocol transfers files?",
    "options": [
      "A. SMTP",
      "B. FTP",
      "C. SNMP",
      "D. DNS"
    ],
    "answer": "B"
  },
  {
    "question": "Which network attack involves overwhelming traffic?",
    "options": [
      "A. Spoofing",
      "B. Phishing",
      "C. DoS",
      "D. Sniffing"
    ],
    "answer": "C"
  },
  {
    "question": "Which medium is cheapest and easiest to install?",
    "options": [
      "A. UTP",
      "B. STP",
      "C. Coaxial",
      "D. Fiber optic"
    ],
    "answer": "A"
  },
  {
    "question": "Which layer defines port numbers?",
    "options": [
      "A. Network",
      "B. Session",
      "C. Presentation",
      "D. Transport"
    ],
    "answer": "D"
  },
  {
    "question": "Which protocol is connection-oriented?",
    "options": [
      "A. UDP",
      "B. TCP",
      "C. IP",
      "D. ICMP"
    ],
    "answer": "B"
  },
  {
    "question": "Which device forwards frames based on MAC address?",
    "options": [
      "A. Router",
      "B. Hub",
      "C. Switch",
      "D. Modem"
    ],
    "answer": "C"
  },
  {
    "question": "Which TCP/IP layer includes HTTP and FTP?",
    "options": [
      "A. Application",
      "B. Transport",
      "C. Internet",
      "D. Network Access"
    ],
    "answer": "A"
  },
  {
    "question": "Which topology uses a single backbone cable?",
    "options": [
      "A. Star",
      "B. Ring",
      "C. Mesh",
      "D. Bus"
    ],
    "answer": "D"
  },
  {
    "question": "Which protocol is used for remote login?",
    "options": [
      "A. FTP",
      "B. Telnet",
      "C. SMTP",
      "D. SNMP"
    ],
    "answer": "B"
  },
  {
    "question": "Which OSI layer converts data format?",
    "options": [
      "A. Session",
      "B. Transport",
      "C. Presentation",
      "D. Application"
    ],
    "answer": "C"
  },
  {
    "question": "Which wireless standard is commonly used for Wi-Fi?",
    "options": [
      "A. IEEE 802.11",
      "B. IEEE 802.3",
      "C. IEEE 802.15",
      "D. IEEE 802.16"
    ],
    "answer": "A"
  },
  {
    "question": "Which component carries the signal?",
    "options": [
      "A. Protocol",
      "B. Sender",
      "C. Receiver",
      "D. Transmission medium"
    ],
    "answer": "D"
  },
  {
    "question": "Which device operates at the Physical layer?",
    "options": [
      "A. Hub",
      "B. Router",
      "C. Switch",
      "D. Firewall"
    ],
    "answer": "A"
  }
];