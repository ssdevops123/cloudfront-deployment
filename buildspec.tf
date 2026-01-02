version: 0.2

phases:
  install:
    commands:
      - echo "Installing Node.js 18"
      - n 18

  pre_build:
    commands:
      - echo installing dependencies..
      - npm install -g @angular/cli@16.2.X --legacy-peer-deps
      - npm install --legacy-peer-deps

  build:
    commands:
      - echo building...
      - npm run build:qa
 
      

artifacts:
  files:
    - "**/*"
  discard-paths: no
  base-directory: dist