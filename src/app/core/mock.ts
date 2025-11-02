import {
  Customer,
  Holiday,
  HolidayStatus,
  NotificationMessage,
  NotificationMessageStatus,
  ProjectMember,
  SubProjectTimeExpense,
  TimeExpense,
  TimeExpenseCreate,
  TimeExpenseReport,
  TimeExpenseReportRequest,
  User,
} from './model';
import { Utilities } from './utilities';

export function getEmptySubProjectTimeExpense(): SubProjectTimeExpense {
  return {
    projectId: '',
    subProjectId: '',
    durationInMinutes: 0,
    comment: '',
  };
}

export function getEmptyTimeExpense(): TimeExpense {
  const tec = getEmptyTimeExpenseCreate();
  return { ...tec, id: '' };
}

export function getEmptyTimeExpenseCreate(): TimeExpenseCreate {
  const tec = {
    projectMemberId: '',
    subProjectId: '',
    date: Utilities.getCurrentDate(),
    startTime: '',
    endTime: '',
    subProjectsTimeExpenses: [],
    breakDurationMinutes: 0,
    totalWorkDurationInMinutes: 0,
  };
  const subTec = getEmptySubProjectTimeExpense();
  return { ...tec, ...subTec };
}

export function getProjectMembersList(): ProjectMember[] {
  return [
    {
      id: '1',
      firstName: 'Peter',
      lastName: 'Doe',
      position: 'CEO',
      startDate: '2023-05-01',
      dailyMinutesToWork: 560,
      dailyHoursToWork: '09:20',
    },
    {
      id: '2',
      firstName: 'Alex',
      lastName: 'Doe',
      position: 'CEO',
      startDate: '2023-05-01',
      dailyMinutesToWork: 560,
      dailyHoursToWork: '09:20',
    },
    {
      id: '3',
      firstName: 'Peter',
      lastName: 'Parker',
      position: 'Developer',
      startDate: '2023-05-01',
      dailyMinutesToWork: 420,
      dailyHoursToWork: '07:00',
    },
    {
      id: '4',
      firstName: 'Max',
      lastName: 'Schmidt',
      position: 'Developer',
      startDate: '2023-05-01',
      dailyMinutesToWork: 560,
      dailyHoursToWork: '09:20',
    },
    {
      id: '5',
      firstName: 'Martin',
      lastName: 'Wunder',
      position: 'Developer',
      startDate: '2023-05-01',
      dailyMinutesToWork: 560,
      dailyHoursToWork: '09:20',
    },
  ];
}

export function getCustomerList(): Customer[] {
  return [
    {
      id: '1',
      name: 'Example Corp',
      mail: 'info@example.com',
      phone: '+49 1555 000000',
      contactPerson: 'Jane Doe',
      customerNumber: 'DE-CPFB23-0001',
      address: {
        street: '123 Example Street',
        zipCode: '00000',
        city: 'Example City',
        country: 'Germany',
      },
      customerSince: '2023',
    },
    {
      id: '2',
      name: 'Example Services',
      mail: 'contact@example.com',
      phone: '+49 1555 000001',
      contactPerson: 'John Doe',
      customerNumber: 'K-0002',
      address: {
        street: '456 Sample Avenue',
        zipCode: '99999',
        city: 'Sample City',
        country: 'Germany',
      },
      customerSince: '2023',
    },
  ];
}

export function getTimeExpenseReportMock(
  request: TimeExpenseReportRequest
): TimeExpenseReport[] {
  const entityType = request.aggregateBy;
  const mockData: TimeExpenseReport[] = [];

  if (entityType === 'customer') {
    mockData.push({
      projectId: '1',
      projectMemberId: '11',
      subProjectId: '6',
      customerId: '1',
      totalWorkMinutes: 500,
      totalBreakMinutes: 60,
      sliceInfo: 'Aggregated values for customer 1',
    });
    mockData.push({
      projectId: '3',
      projectMemberId: '11',
      subProjectId: '7',
      customerId: '2023-02',
      totalWorkMinutes: 450,
      totalBreakMinutes: 45,
      sliceInfo: 'Aggregated values for customer 3',
    });
  } else if (entityType === 'project') {
    mockData.push({
      projectId: '1',
      projectMemberId: '11',
      subProjectId: '6',
      customerId: '1',
      totalWorkMinutes: 500,
      totalBreakMinutes: 60,
      sliceInfo: 'Aggregated values for project 1',
    });
    mockData.push({
      projectId: '2',
      projectMemberId: '12',
      subProjectId: '5',
      customerId: '2',
      totalWorkMinutes: 600,
      totalBreakMinutes: 90,
      sliceInfo: 'Aggregated values for project 2',
    });
  } else if (entityType === 'projectMember') {
    mockData.push({
      projectId: '1',
      projectMemberId: '11',
      subProjectId: '6',
      customerId: '1',
      totalWorkMinutes: 500,
      totalBreakMinutes: 60,
      sliceInfo: 'Aggregated values for project member 1',
    });
    mockData.push({
      projectId: '2',
      projectMemberId: '12',
      subProjectId: '5',
      customerId: '2023-02',
      totalWorkMinutes: 700,
      totalBreakMinutes: 110,
      sliceInfo: 'Aggregated values for project member 12',
    });
  } else if (entityType === 'subProject') {
    mockData.push({
      projectId: '1',
      projectMemberId: '11',
      subProjectId: '6',
      customerId: '1',
      totalWorkMinutes: 500,
      totalBreakMinutes: 60,
      sliceInfo: 'Aggregated values for subproject 1',
    });
    mockData.push({
      projectId: '1',
      projectMemberId: '13',
      subProjectId: '7',
      customerId: '20000001',
      totalWorkMinutes: 800,
      totalBreakMinutes: 95,
      sliceInfo: 'Aggregated values for subproject 7',
    });
  } else if (entityType === 'company' || entityType === '') {
    mockData.push({
      projectId: '-',
      projectMemberId: '-',
      subProjectId: '-',
      customerId: '-',
      totalWorkMinutes: 5000,
      totalBreakMinutes: 600,
      sliceInfo: 'Aggregated values total',
    });
  }
  return mockData;
}

export function defaultTimeExpenseReportRequest(): TimeExpenseReportRequest {
  return {
    startDate: Utilities.getFirstDayOfMonth(),
    endDate: Utilities.getCurrentDate(),
    aggregateBy: 'project',
  };
}

export function getEmptyUser(): User {
  return {
    email: 'EMPTY',
    name: 'EMPTY',
    roles: [],
    projectMemberId: '-1',
  };
}

export function getEmptyProjectMember(): ProjectMember {
  return {
    id: '0',
    firstName: '',
    lastName: '',
    position: '',
    startDate: '0000-00-00',
    dailyMinutesToWork: 0,
    dailyHoursToWork: '00:00',
  };
}

export function getHolidayList(): Holiday[] {
  return [
    {
      id: '123',
      projectMemberId: '1',
      startDate: '2023-10-10',
      endDate: '2023-10-12',
      halfDay: false,
      paid: true,
      comment: 'I want to take vacation',
      status: HolidayStatus.Pending,
    },
    {
      id: '124',
      projectMemberId: '1',
      startDate: '2023-11-15',
      endDate: '2023-11-17',
      halfDay: false,
      paid: true,
      comment: 'approved',
      status: HolidayStatus.Approved,
    },
    {
      id: '125',
      projectMemberId: '11',
      startDate: '2023-12-05',
      endDate: '2023-12-15',
      halfDay: false,
      paid: true,
      comment: 'not possible',
      status: HolidayStatus.Rejected,
    },
  ];
}
export function getEmptyNotificationMessage(): NotificationMessage {
  return {
    id: '-1',
    status: NotificationMessageStatus.New,
    message: '',
    title: '',
    link: '',
    timeStamp: new Date().toString(),
    projectMemberId: '-1',
  };
}

export function getTestNotificationMessage(): NotificationMessage {
  return {
    id: '123',
    status: NotificationMessageStatus.New,
    message: 'Das ist eine neue Testnachricht',
    title: 'sample mock message',
    link: 'holidays/manage',
    timeStamp: new Date().toString(),
    projectMemberId: '1',
  };
}

export function getTestNotificationMessage2(): NotificationMessage {
  return {
    id: '23',
    status: NotificationMessageStatus.New,
    message: 'Das ist eine neue Testnachricht',
    title: 'sample mock message',
    link: 'holidays/manage',
    timeStamp: new Date().toString(),
    projectMemberId: '1',
  };
}

export function getTestNotificationMessage3(): NotificationMessage {
  return {
    id: '3',
    status: NotificationMessageStatus.New,
    message: 'Das ist eine neue Testnachricht',
    title: 'sample mock message',
    link: 'holidays/manage',
    timeStamp: new Date().toString(),
    projectMemberId: '1',
  };
}
