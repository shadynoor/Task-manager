import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService } from './task.service';
import { firstValueFrom } from 'rxjs';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getTasks should request tasks.json and return data', async () => {
    const mockResponse = {
      tasks: [],
      meta: { totalCount: 0, lastUpdated: '' },
    };

    const promise = firstValueFrom(service.getTasks());

    const req = httpMock.expectOne('assets/data/tasks.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
    const res = await promise;
    expect(res).toEqual(mockResponse);
  });

  it('getStatistics should request statistics.json and return data', async () => {
    const mockResponse = {
      statistics: [],
      lastUpdated: '',
    };

    const promise = firstValueFrom(service.getStatistics());

    const req = httpMock.expectOne('assets/data/statistics.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
    const res = await promise;
    expect(res).toEqual(mockResponse);
  });
});
