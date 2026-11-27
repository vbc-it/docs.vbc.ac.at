---
title: Analyze Wi-Fi performance problems
description: Collect diagnostics and analyze Wi-Fi performance problems on campus networks.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/support/network-diagnostics/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/support/network-diagnostics/index.md
last_updated: '2026-11-25'
section: Support
audience:
- campus-users
- service-owners
tags:
- troubleshooting
- networking
- support
status: current
---

# Analyze Wi-Fi performance problems

Poor Wi-Fi performance is not always caused by Wi-Fi itself. Several components are required for different services and can affect performance.

![WiFi performance analysis flowchart showing network components from client device to internet uplink](<https://vbc-it.github.io/docs.vbc.ac.at/support/assets/network-diagnostics/graph.dot.png>)

*WiFi performance analysis flowchart showing network components affecting performance*

## Quick check

To identify the problem, run three tests:

- In a terminal, ping your Wi-Fi gateway (see [Ping the Wi-Fi gateway](<#ping-the-wi-fi-gateway>)).
- Run Speedtest 1 (commodity internet) at [netztest.at](<https://www.netztest.at/en/>).
- Run Speedtest 2 (academic internet) at [a1.net internet speed test](<https://www.a1.net/internet-speedtest>).

Results:

| Ping | Speedtest 1 commodity | Speedtest 2 academic | Problem |
| --- | --- | --- | --- |
| Round-trip time of 50 ms or more | Below 20 Mbit/s | Below 20 Mbit/s | Poor radio conditions |
| Round-trip time below 50 ms | Below 20 Mbit/s | Above 50 Mbit/s | Commodity internet traffic exhausted |

## Details

### Overloading of the air interface

A common reason for poor Wi-Fi performance is local radio spectrum overload. At 5 GHz, bandwidth is better but range to the access point is shorter than at 2.4 GHz. The end device chooses the frequency band and access point.

On an Apple laptop, Command-click the Wi-Fi symbol in the upper-right corner to see which frequency band is in use.

#### Ping the Wi-Fi gateway

The best way to test the air interface with as few other dependencies as possible is to ping your Wi-Fi gateway, the first router behind the access point. Find its address, then ping it:

##### macOS

```bash
ping "$(ipconfig getoption en0 router)"
```

If your Wi-Fi interface is not `en0`, find it with `networksetup -listallhardwareports`.

##### Windows

```powershell
ipconfig
```

Note the **Default Gateway** of your Wi-Fi adapter, then run `ping` with that address.

##### Linux

```bash
ping "$(ip route show default | awk '{print $3; exit}')"
```

A round-trip time below 50 ms is acceptable.

### Rate limit on commodity internet traffic

In the past, the commodity portion of the internet uplink sometimes hit its rate limit. This happened when traffic that should have used the academic path came in over the commodity path. Those cases were resolved, but similar problems can occur again with other applications.

The best way to test against a rate-limit situation on the commodity internet is to run a speed test, which is known to use our commodity internet. E.g.:

[netztest.at](<https://www.netztest.at/en/>)

You should see approximately 160 Mbit/s. If you see much less and the air interface is not overloaded, there is a problem with the internet uplink.

Another speed test, which is known to use our academic internet uplink, can be used as a counter-test. E.g.:

[a1.net internet speed test](<https://www.a1.net/internet-speedtest>)
