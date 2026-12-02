// Libs
import { useState } from 'react';

// Components
import { Tabs, TabsContent } from '@/components/ui/tabs';
import EmployeeList from '@/features/employee/components/EmployeeList';
import EmployeeToolbar, {
  type EmployeeStatusFilter,
} from '@/features/employee/components/EmployeeToolbar';

// Others

const EmployeePage = () => {
  const [statusFilter, setStatusFilter] = useState<EmployeeStatusFilter>('all');

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <Tabs defaultValue="outline" className="w-full flex-col justify-start gap-6">
          <TabsContent
            value="outline"
            className="relative flex flex-col gap-4 overflow-auto px-4 lg:px-6"
          >
            <EmployeeToolbar
              search=""
              onSearchChange={(value) => console.log(value)}
              statusFilter={statusFilter}
              onStatusChange={(value) => setStatusFilter(value)}
            />

            <EmployeeList />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default EmployeePage;
