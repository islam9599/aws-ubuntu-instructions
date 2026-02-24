import { CodeBlock } from "./code-block"
import { Terminal, Server, Shield, Settings, CheckCircle, AlertTriangle, Info } from "lucide-react"

function SectionHeading({ id, icon: Icon, title }: { id: string; icon: React.ElementType; title: string }) {
  return (
    <div id={id} className="flex items-center gap-3 scroll-mt-20 pt-8 pb-3 border-b border-border">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
    </div>
  )
}

function StepNumber({ number }: { number: number }) {
  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
      {number}
    </span>
  )
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 flex gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
      <Info className="h-5 w-5 shrink-0 text-primary mt-0.5" />
      <div className="text-sm text-foreground leading-relaxed">{children}</div>
    </div>
  )
}

function WarningBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 flex gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4">
      <AlertTriangle className="h-5 w-5 shrink-0 text-destructive mt-0.5" />
      <div className="text-sm text-foreground leading-relaxed">{children}</div>
    </div>
  )
}

export function DocContent() {
  return (
    <article className="min-w-0 flex-1">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
          FastAPI EC2 Deployment Guide
        </h1>
        <p className="mt-3 text-base text-muted-foreground leading-relaxed">
          Complete instructions for connecting to your AWS EC2 instance and managing the FastAPI application with Nginx reverse proxy.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Server className="h-3 w-3" /> AWS EC2
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Terminal className="h-3 w-3" /> FastAPI
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Shield className="h-3 w-3" /> Nginx
          </span>
        </div>
      </div>

      {/* Prerequisites */}
      <SectionHeading id="prerequisites" icon={CheckCircle} title="Prerequisites" />
      <div className="mt-4 space-y-3">
        <p className="text-sm text-foreground leading-relaxed">
          Before you begin, ensure you have the following:
        </p>
        <ul className="space-y-2 pl-1">
          <li className="flex items-start gap-3 text-sm text-foreground leading-relaxed">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            The PEM key file: <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">ecommerce_fastapi_key.pem</code>
          </li>
          <li className="flex items-start gap-3 text-sm text-foreground leading-relaxed">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            SSH client installed (Terminal on macOS/Linux, or PuTTY on Windows)
          </li>
          <li className="flex items-start gap-3 text-sm text-foreground leading-relaxed">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            Network access to the EC2 instance (port 22 for SSH, port 80/443 for HTTP)
          </li>
        </ul>
        <InfoBox>
          Make sure your <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">.pem</code> file has the correct permissions. Run <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">chmod 400 ecommerce_fastapi_key.pem</code> before connecting.
        </InfoBox>
      </div>

      {/* SSH Connection */}
      <SectionHeading id="ssh-connect" icon={Terminal} title="Step 1: SSH Connection" />
      <div className="mt-4 space-y-4">
        <div className="flex items-start gap-3">
          <StepNumber number={1} />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Connect to the EC2 instance via SSH</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              Use the following command to establish a secure shell connection to your server:
            </p>
            <CodeBlock
              code={`ssh -i "ecommerce_fastapi_key.pem" ubuntu@ec2-54-180-113-10.ap-northeast-2.compute.amazonaws.com`}
            />
          </div>
        </div>
        <WarningBox>
          If you receive a &quot;Permission denied&quot; error, double-check that the <code className="rounded bg-destructive/10 px-1.5 py-0.5 font-mono text-xs">.pem</code> file permissions are set to <code className="rounded bg-destructive/10 px-1.5 py-0.5 font-mono text-xs">400</code> and that you are using the correct username (<code className="rounded bg-destructive/10 px-1.5 py-0.5 font-mono text-xs">ubuntu</code>).
        </WarningBox>
      </div>

      {/* Verify Server */}
      <SectionHeading id="verify-server" icon={CheckCircle} title="Step 2: Verify the FastAPI Server" />
      <div className="mt-4 space-y-4">
        <div className="flex items-start gap-3">
          <StepNumber number={2} />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Check that FastAPI is running</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              Once connected to the server, verify the FastAPI application is running on port 8000:
            </p>
            <CodeBlock code="curl http://127.0.0.1:8000" />
            <InfoBox>
              {'You should see a JSON response (e.g., '}
              <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">
                {'{"message": "Hello World"}'}
              </code>
              {'). If the connection is refused, the FastAPI service may not be running.'}
            </InfoBox>
          </div>
        </div>
      </div>

      {/* Systemd Config */}
      <SectionHeading id="systemd-config" icon={Settings} title="Step 3: Systemd Configuration" />
      <div className="mt-4 space-y-4">
        <div className="flex items-start gap-3">
          <StepNumber number={3} />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Reload the systemd daemon</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              After making changes to any systemd service files, reload the daemon to apply the new configuration:
            </p>
            <CodeBlock code="sudo systemctl daemon-reload" />
          </div>
        </div>
        <InfoBox>
          This command is required whenever you modify a <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">.service</code> file in <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">/etc/systemd/system/</code>. It does not restart any services automatically.
        </InfoBox>
      </div>

      {/* Nginx Configuration */}
      <SectionHeading id="nginx-config" icon={Shield} title="Step 4: Nginx Configuration" />
      <div className="mt-4 space-y-6">
        <div className="flex items-start gap-3">
          <StepNumber number={4} />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Test the Nginx configuration</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              Before applying any changes, always test the Nginx config for syntax errors:
            </p>
            <CodeBlock code="sudo nginx -t" />
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {'Expected output on success:'}
            </p>
            <CodeBlock
              language="output"
              code={`nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful`}
            />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <StepNumber number={5} />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Edit the default Nginx site configuration</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              Open the default site configuration file to review or modify:
            </p>
            <CodeBlock code="sudo vi /etc/nginx/sites-available/default" />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <StepNumber number={6} />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Edit the FastAPI Nginx configuration</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              Open the FastAPI-specific Nginx configuration file:
            </p>
            <CodeBlock code="sudo vim /etc/nginx/sites-enabled/fastapi_nginx" />
            <InfoBox>
              This is the main Nginx configuration for proxying requests to your FastAPI application. It should contain a <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">proxy_pass</code> directive pointing to <code className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">http://127.0.0.1:8000</code>.
            </InfoBox>

            <p className="mt-4 text-sm font-medium text-foreground">
              Example Nginx configuration:
            </p>
            <CodeBlock
              language="nginx"
              code={`server {
    listen 80;
    server_name ec2-54-180-113-10.ap-northeast-2.compute.amazonaws.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`}
            />
          </div>
        </div>
      </div>

      {/* Nginx Status */}
      <SectionHeading id="nginx-status" icon={Server} title="Step 5: Check Nginx Status" />
      <div className="mt-4 space-y-4">
        <div className="flex items-start gap-3">
          <StepNumber number={7} />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Verify Nginx is running</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              Check the current status of the Nginx service:
            </p>
            <CodeBlock code="sudo systemctl status nginx" />
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {'Look for '}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">Active: active (running)</code>
              {' in the output. If it is not running, start it with:'}
            </p>
            <CodeBlock code="sudo systemctl start nginx" />
          </div>
        </div>
      </div>

      {/* Troubleshooting */}
      <SectionHeading id="troubleshooting" icon={AlertTriangle} title="Troubleshooting" />
      <div className="mt-4 space-y-4">
        <div className="rounded-lg border border-border bg-secondary/40 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/60">
                <th className="px-4 py-3 text-left font-semibold text-foreground">Issue</th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">Solution</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="px-4 py-3 text-foreground align-top">Connection refused on SSH</td>
                <td className="px-4 py-3 text-muted-foreground">Check security group allows inbound port 22</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-4 py-3 text-foreground align-top">
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">curl</code> returns connection refused
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  Ensure FastAPI is running: <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">sudo systemctl status fastapi</code>
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-4 py-3 text-foreground align-top">Nginx config test fails</td>
                <td className="px-4 py-3 text-muted-foreground">
                  Check syntax in <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">/etc/nginx/sites-enabled/</code>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-foreground align-top">502 Bad Gateway</td>
                <td className="px-4 py-3 text-muted-foreground">
                  FastAPI is not running or <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">proxy_pass</code> URL is incorrect
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium text-foreground">Useful log commands:</p>
          <CodeBlock
            language="bash"
            code={`# View Nginx error logs
sudo tail -f /var/log/nginx/error.log

# View Nginx access logs
sudo tail -f /var/log/nginx/access.log

# View FastAPI service logs
sudo journalctl -u fastapi -f

# Restart all services
sudo systemctl restart fastapi
sudo systemctl restart nginx`}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 border-t border-border pt-6 pb-12">
        <p className="text-xs text-muted-foreground">
          Last updated: February 2026 &middot; Server: ap-northeast-2 (Seoul)
        </p>
      </div>
    </article>
  )
}
