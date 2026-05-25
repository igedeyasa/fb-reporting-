#!/usr/bin/env python3
"""
Data Processing Script for FB Reporting System
Handles data analysis, statistics calculation, and report generation
"""

import json
import sys
from datetime import datetime
from typing import Dict, List, Any

class ReportProcessor:
    def __init__(self):
        self.timestamp = datetime.now().isoformat()

    def process_report_data(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Process report data and return analysis
        """
        try:
            result = {
                'status': 'success',
                'timestamp': self.timestamp,
                'data': data,
                'analysis': self._analyze_data(data)
            }
            return result
        except Exception as e:
            return {
                'status': 'error',
                'error': str(e),
                'timestamp': self.timestamp
            }

    def _analyze_data(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Analyze report data
        """
        analysis = {
            'total_items': data.get('items', 0),
            'agent': data.get('agent', 'Unknown'),
            'date': data.get('date', ''),
            'status': data.get('status', 'Unknown'),
            'completion_percentage': self._calculate_completion(data),
            'summary': f"Report for {data.get('agent')} on {data.get('date')}"
        }
        return analysis

    def _calculate_completion(self, data: Dict[str, Any]) -> float:
        """
        Calculate completion percentage based on status
        """
        status = data.get('status', '').lower()
        if status == 'completed':
            return 100.0
        elif status == 'in progress':
            return 50.0
        elif status == 'pending review':
            return 75.0
        else:
            return 0.0

    def generate_statistics(self, reports: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Generate statistics from multiple reports
        """
        if not reports:
            return {'error': 'No reports provided'}

        total_items = sum(r.get('items', 0) for r in reports)
        completed = len([r for r in reports if r.get('status', '').lower() == 'completed'])

        return {
            'total_reports': len(reports),
            'total_items': total_items,
            'completed_reports': completed,
            'in_progress_reports': len(reports) - completed,
            'average_items_per_report': total_items / len(reports) if reports else 0,
            'timestamp': self.timestamp
        }

def main():
    """
    Main function - receives JSON input from stdin
    """
    try:
        # Read input from stdin
        input_data = sys.stdin.read()
        data = json.loads(input_data)
        
        processor = ReportProcessor()
        
        # Process based on input type
        if 'process_report' in data:
            result = processor.process_report_data(data['process_report'])
        elif 'statistics' in data:
            result = processor.generate_statistics(data['statistics'])
        else:
            result = {'error': 'Invalid input format'}
        
        # Output result as JSON
        print(json.dumps(result))
        sys.exit(0)
        
    except json.JSONDecodeError:
        print(json.dumps({'error': 'Invalid JSON input'}))
        sys.exit(1)
    except Exception as e:
        print(json.dumps({'error': str(e)}))
        sys.exit(1)

if __name__ == '__main__':
    main()