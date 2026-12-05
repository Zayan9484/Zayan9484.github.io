from pathlib import Path
from html import escape as e
import json

ROOT=Path(__file__).parent
D=ROOT/'docs'
SITE='https://zayan9484.github.io'
GITHUB='https://github.com/Zayan9484'
LINKEDIN='https://www.linkedin.com/in/muhammadzayan/'
EMAIL='muhammad.zayan9484@gmail.com'
RADAR='https://startup-radar-alpha.vercel.app'
RADAR_REPO='https://github.com/Zayan9484/startup-radar'
NOTIQ_RELEASE='https://github.com/Zayan9484/notiq/releases/latest'
NOTIQ_SKILL='https://agensi.io/skills/meeting-notes-summary-action-items-and-who-said-what'
def drive(id): return 'https://drive.google.com/file/d/'+id+'/view'
def ext(url,label,cls='text-link'):
    return f'<a class="{cls}" href="{e(url)}" target="_blank" rel="noopener noreferrer">{label} <span aria-hidden="true">↗</span></a>'
def tags(items):return '<div class="tags">'+''.join('<span>'+e(t)+'</span>' for t in items)+'</div>'
def section(label,title,body):return f'<section class="article-section"><span class="eyebrow">{label}</span><h2>{title}</h2>{body}</section>'
def bullets(items):return '<ul class="clean-list">'+''.join('<li>'+t+'</li>' for t in items)+'</ul>'
def code(text):return '<pre><code>'+e(text)+'</code></pre>'
def note_box(title,text):return f'<aside class="callout"><strong>{title}</strong><p>{text}</p></aside>'
PROJECTS=[
dict(slug='soc-detection',title='SOC Detection Engineering',category='security',label='Cybersecurity',status='Documented exercise',year='2026',desc='From endpoint and network telemetry to validated alerts, event correlation and analyst investigations.',tools=['Wazuh','Suricata','Sysmon','MITRE ATT&CK'],repo=GITHUB+'/SOC-Detection-Engineering',art='security'),
dict(slug='aws-platform',title='AWS Production DevOps Platform',category='cloud',label='Cloud & DevOps',status='In progress',year='2026',desc='An incremental platform project. The current phase covers repository setup, Git workflows and troubleshooting.',tools=['Git','AWS roadmap','Docker roadmap','Terraform roadmap'],repo='https://drive.google.com/drive/folders/15CJfqoAAoBntBb882XafRhCgmyKo-nYT',art='cloud'),
dict(slug='aws-iam',title='AWS IAM & Cloud Infrastructure',category='cloud',label='Cloud infrastructure',status='Documented exercises',year='2023–2025',desc='Development and production EC2 resources, policy-based access checks, scaling and static hosting exercises.',tools=['EC2','IAM','VPC','S3'],repo=GITHUB+'/AWS-Projects',art='iam'),
dict(slug='gcp-networking',title='Google Cloud Networking Projects',category='cloud',label='Cloud infrastructure',status='Guided exercises',year='2026',desc='Exploring private VM access, Cloud NAT, VPCs and the relationship between load balancing and instance groups.',tools=['GCP','VPC','Cloud NAT','IAP'],repo=drive('1Wzs_LBmAqA0AS4Ebevy4LZ3kGAFDsN0a'),art='network'),
dict(slug='network-segmentation',title='Enterprise Network Segmentation',category='security',label='Network security',status='Simulation exercise',year='2023',desc='VLANs, port security, routing and resilient switching in a simulated enterprise network.',tools=['Packet Tracer','VLANs','STP','Port Security'],repo=GITHUB+'/Networking',art='network'),
dict(slug='complaint-hub',title='Complaint Resolution Hub',category='systems',label='Application systems',status='Final year project',year='2025–2026',desc='A complaint-management workflow with authentication, role-based access, tracking, dashboards and reporting.',tools=['Python','Django','SQLite','RBAC'],repo=None,art='systems'),
dict(slug='startup-radar',title='Startup Radar',category='ai',label='GenAI Development',status='Live · open source',year='2026',desc='A startup and company discovery product for exploring companies, junior roles and remote-work evidence.',tools=['Product development','Search & filters','Company directory'],repo=RADAR,art='radar'),
dict(slug='notiq',title='NOTIQ',category='ai',label='GenAI Development',status='Released · v0.15.1',year='2026',desc='A Windows app that writes AI notes for any meeting or video and shows where your time on the PC goes. It grew out of CueNote, my Chrome extension for video notes.',tools=['Electron','Gemini','Node.js','Chrome extension'],repo=GITHUB+'/notiq',art='notes')]
