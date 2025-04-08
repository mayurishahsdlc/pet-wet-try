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
        stage('Create Env File') {
            when {
                branch 'main'
            }
            environment {
                VITE_API_URL = credentials("PETVET_QA_VITE_API_URL")
            }
            steps {
                echo 'Creating Environment Variables for branch: ' + env.BRANCH_NAME
                sh '''#!/bin/bash
                touch .env
                echo VITE_API_URL=$VITE_API_URL >> .env
                '''
            }
        }

        stage('Install Dependencies') {
            when {
                branch 'main'
            }
            steps {
                sh 'npm install'
            }
        }

        stage('Build Project') {
            when {
                branch 'main'
            }
            environment {
                VITE_API_URL = credentials("PETVET_QA_VITE_API_URL")
            }
            steps {
                echo 'Deploying the software'
                sh '''#!/bin/bash
                echo "API URL is: $VITE_API_URL"
                npm run build
                '''
            }
        }
    }
}
