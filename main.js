let testResults = [false, false, false, false, false];

        function showPage(pageNum) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById('page' + pageNum).classList.add('active');
        }

        function goToTests() {
            showPage(2);
        }

        function goToReport() {
            const passCount = testResults.filter(r => r).length;
            const warnCount = testResults.length - passCount;
            
            document.getElementById('passCount').textContent = passCount;
            document.getElementById('warnCount').textContent = warnCount;
            document.getElementById('uptime').textContent = (95 + Math.random() * 4).toFixed(1) + '%';
            document.getElementById('efficiency').textContent = Math.floor(85 + Math.random() * 12) + '%';
            
            showPage(3);
        }

        function runTest(testId) {
            const status = document.getElementById('status' + testId);
            const progress = document.getElementById('progress' + testId);
            const fill = document.getElementById('fill' + testId);
            
            if (status.textContent === 'RUNNING') return;
            
            status.textContent = 'RUNNING';
            status.className = 'test-status status-running';
            progress.style.display = 'block';
            fill.style.width = '0%';
            
            let width = 0;
            const interval = setInterval(() => {
                width += Math.random() * 15;
                if (width >= 100) {
                    width = 100;
                    clearInterval(interval);
                    
                    const passed = Math.random() > 0.3;
                    testResults[testId] = passed;
                    
                    status.textContent = passed ? 'PASS' : 'WARNING';
                    status.className = passed ? 'test-status status-pass' : 'test-status status-warning';
                }
                fill.style.width = width + '%';
            }, 100);
        }

        function resetSystem() {
            testResults = [false, false, false, false, false];
            
            for (let i = 0; i < 5; i++) {
                const status = document.getElementById('status' + i);
                const progress = document.getElementById('progress' + i);
                const fill = document.getElementById('fill' + i);
                
                status.textContent = 'IDLE';
                status.className = 'test-status status-idle';
                progress.style.display = 'none';
                fill.style.width = '0%';
            }
            
            showPage(1);
        }