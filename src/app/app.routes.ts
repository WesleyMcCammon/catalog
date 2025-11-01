import { Routes } from '@angular/router';
import { CategoryPages } from './component/category-pages/category-pages';
import { HomePage } from './component/home-page/home-page';
import { MainCatalog } from './component/main-catalog/main-catalog';
import { SearchResults } from './component/search-results/search-results';
import { ComparisonTool } from './component/comparison-tool/comparison-tool';
import { ProductDetail } from './component/product-detail/product-detail';

export const routes: Routes = [
    { path: '', component: HomePage},
    { path: 'categories', component: CategoryPages},
    { path: 'catalog', component: MainCatalog},
    { path: 'search-results', component: SearchResults},
    { path: 'comparison-tool', component: ComparisonTool},
    { path: 'product-detail', component: ProductDetail}
];
