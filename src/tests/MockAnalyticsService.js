// Mirror the initialized service contract without sending network events.
export default class MockAnalyticsService {
  sendTrackingLogEvent = jest.fn();

  identifyAuthenticatedUser = jest.fn();

  identifyAnonymousUser = jest.fn();

  sendTrackEvent = jest.fn();

  sendPageEvent = jest.fn();
}

