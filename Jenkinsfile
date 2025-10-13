pipeline {
    agent any

    options {
        skipStagesAfterUnstable()
        disableRestartFromStage()
    }

    tools {
        nodejs "nodejs"
    }

    stages {

        stage('Install') {
            when {
                branch 'main'
            }
            environment {
                VITE_API_URL = credentials("PETVET_QA_VITE_API_URL")
            }
            steps {
                echo "Creating Environment variables for branch: ${env.BRANCH_NAME}"
                sh '''
                    #!/bin/bash
                    touch .env
                    echo "VITE_API_URL=${VITE_API_URL}" >> .env
                    npm install --force
                '''
            }
        }

        stage('Build and Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo 'Building and deploying the software...'
                sh '''
                    #!/bin/bash
                    npm run build
                '''
            }
        }
    }
}
