# mets_ascot-demo

### Target-Effect Package for METIS

### Step #1 - Go to the environment.json file found in the root directory of the METIS project

This file will contain the sensitive information needed for METIS to work properly. In this file, you will need to add a variable called `"ascotDemo"` which will be an object containing the properties listed below. These properties will be used to ensure the target-environment works properly.

- `“protocol”` — The protocol to use for the API. This determines the scheme used for the network requests (e.g. `https`://api.example.lan).
  - Currently, the only protocols supported are `http` and `https`.
  - **Only include the name (e.g. `https`). Don't include delimiters (e.g. `/` or `:`).**
- `“address”` — The address to use for the API. It specifies the location of the server to which requests will be sent (e.g. `api.example.lan`).
  - You can include your port in the address (e.g. api.example.lan:`3000`) or use the `port` property below.
  - If the port is included in the `address` property itself, then it will be automatically detected and used. **The port used in the `address` property takes priority over the `port` property below.**
  - If no port is included in the `address` property itself or in the `port` property below, then a default port will be used depending on what the protocol is. For `https`, the default port is `443`. For `http`, the default port is `80`.
- `"port"` (_optional_) — The port to use for the API. It specifies the port number on the server to which requests will be sent.
  - You can include your port in the `address` property above (e.g. api.example.lan:`3000`) instead of using the `port` property. If included in the `address` property above, the port will be automatically detected and used. **The port used in the `address` property above takes priority over the `port` property.**
  - If no port is included in the `address` property above or in the `port` property itself, then a default port will be used depending on what the protocol is. For `https`, the default port is `443`. For `http`, the default port is `80`.
- `“username”` (_optional_) — The username for basic authentication. This is added to the request headers and is used to authenticate the user making the request in conjunction with the password.
- `“password”` (_optional_) — The password for basic authentication. This is added to the request headers and is used to authenticate the user making the request in conjunction with the username.
- `“apiKey”` (_optional_) — The API key to use for authentication. This is a token that is used to authenticate the user making the request.
  - The API key in the request headers will look like this:
    - `headers: { "api-key": "<your-api-key>" }`
- `"rejectUnauthorized"` (_optional_) — Controls whether TLS client verifies the server's certificate against trusted Certificate Authorities (CAs).
  - If `true`, the server will reject any connection which is not authorized with the trusted Certificate Authorities (CAs).
  - If `false`, the server will accept any certificate, even if it is invalid.

```typescript
{
  "ascotDemo": {
    // Default: "http" (see description above)
    "protocol": "<your-protocol>",
    // Default: "localhost:80" (see description above)
    "address": "<your-address-here>",
    // Default: 80 or 443 (see description above)
    "port": "<your-port-here>"
    // Default: undefined (see description above)
    "username": "<your-username-here>",
    // Default: undefined (see description above)
    "password": "<your-password-here>",
    // Default: undefined (see description above)
    "apiKey": "<your-api-key-here>",
    // Default: true (see description above)
    "rejectUnauthorized": "<boolean>",
  },
}
```

### Step #2 - Go to the target-env directory found in the integration directory

`$ cd integration/target-env`

### Step #3 - Clone the metis_ascot-demo repository from GitHub

`$ git clone <cloning-method-here>`

### Step #4 - Start/Restart the METIS

Once the server successfully starts you should see these messages in the terminal…

```jsx
$ Target Environment successfully loaded.
$ Started server on port <your-port>
```

### Step #5 - Verify that the target environment exists in METIS

1. Using the METIS UI (User-Interface) click on a pre-existing mission found on the home page within the list called `Missions`, or create a new mission.
2. Once you are navigated to the Mission Page, click on any tab at the top of the mission map that is **NOT** called `Master` (The default force is called `Friendly Force`) and locate a mission-node that has a lightning bolt icon or a device icon displayed on it on the mission map.
3. If there are not any mission-nodes that fit this description, then click on any mission-node. Then, in the side panel to the right of the mission map, scroll to the bottom and click the executable toggle so that it's enabled.
4. You will then need to click on an action displayed in the list of actions at the bottom of that side panel (beneath the executable toggle).
5. Once you select an action, scroll to the bottom of the side panel with all the action’s details and locate the effects list.
6. Once you locate the effects list, click on the new effect button and click the target environment dropdown. This is where the target environment will be displayed if it was successfully loaded in to METIS upon server startup.
