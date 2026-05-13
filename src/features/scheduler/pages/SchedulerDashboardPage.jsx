import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { schedulerService } from '@api/services';

function SchedulerDashboardPage() {
  const queryClient = useQueryClient();

  const { data: status, isLoading, error } = useQuery({
    queryKey: ['scheduler', 'status'],
    queryFn: schedulerService.getStatus,
    refetchInterval: 30000,
  });

  const runSchedulerMutation = useMutation({
    mutationFn: schedulerService.runNow,
    onSuccess: () => {
      queryClient.invalidateQueries(['scheduler']);
      alert('Scheduler started successfully!');
    },
    onError: (error) => {
      alert('Failed to start scheduler: ' + error.message);
    },
  });

  if (isLoading) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-600">Loading scheduler status...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-red-600">
        <p>Error loading scheduler: {error.message}</p>
      </div>
    );
  }

  const statusData = status?.data || status || {};

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">AI Scheduler Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Status</h3>
          <p className={`text-2xl font-bold ${statusData.isRunning ? 'text-green-600' : 'text-blue-600'}`}>
            {statusData.isRunning ? 'Running' : statusData.lastStatus || 'Not Started'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Last Run</h3>
          <p className="text-sm text-gray-600">
            {statusData.lastRunAt || 'Never'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Next Run</h3>
          <p className="text-sm text-gray-600">
            {statusData.nextRunAt || 'Not Scheduled'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Tours Checked</h3>
          <p className="text-4xl font-bold text-blue-600">
            {statusData.lastToursChecked || 0}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Errors Found</h3>
          <p className="text-4xl font-bold text-red-600">
            {statusData.lastErrorsFound || 0}
          </p>
        </div>
      </div>

      <div className="mb-8">
        <button
          onClick={() => runSchedulerMutation.mutate()}
          disabled={runSchedulerMutation.isPending || statusData.isRunning}
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {runSchedulerMutation.isPending ? 'Starting...' : 
           statusData.isRunning ? 'Scheduler Running...' : 'Run Now'}
        </button>
      </div>

      {statusData.logs && statusData.logs.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Recent Schedule Logs</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Run Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Started At</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Finished At</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Tours</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Errors</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {statusData.logs.map((log, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{log.RunDate}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{log.StartedAt}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{log.FinishedAt}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right">{log.ToursChecked}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right">{log.ErrorsFound}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                        log.Status === 'Completed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {log.Status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default SchedulerDashboardPage;
