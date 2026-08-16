import { get } from './client';
import type {
  RevenueMetrics,
  ExecutiveKPI,
  PredictiveForecast,
  AIEconomicsBenchmark,
  BusinessRecommendation,
  CustomerMetrics,
  ProductAnalytics,
  GrowthMetrics,
} from '@app-types/business.types';

export async function getBusinessDashboard(role?: string) {
  return get('/business/dashboard', { params: { role } });
}

export async function getRevenueMetrics(): Promise<RevenueMetrics> {
  return get<RevenueMetrics>('/business/revenue');
}

export async function getCustomerMetrics(): Promise<CustomerMetrics> {
  return get<CustomerMetrics>('/business/customers');
}

export async function getProductAnalytics(): Promise<ProductAnalytics> {
  return get<ProductAnalytics>('/business/product');
}

export async function getGrowthMetrics(): Promise<GrowthMetrics> {
  return get<GrowthMetrics>('/business/growth');
}

export async function getExecutiveKPIs(): Promise<ExecutiveKPI[]> {
  return get<ExecutiveKPI[]>('/business/kpis');
}

export async function getForecasts(): Promise<PredictiveForecast> {
  return get<PredictiveForecast>('/business/forecast');
}

export async function getBusinessRecommendations(): Promise<{ recommendations: BusinessRecommendation[] }> {
  return get<{ recommendations: BusinessRecommendation[] }>('/business/recommendations');
}

export async function getAIEconomicsBenchmarks(): Promise<AIEconomicsBenchmark> {
  return get<AIEconomicsBenchmark>('/business/benchmarks');
}
