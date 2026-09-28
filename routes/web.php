<?php

use App\Models\Cake;
use App\Models\Category;
use App\Models\Testimonial;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    $cakes = Cake::with('category')->where('is_signature', true)->latest()->take(6)->get()->map(function ($cake) {
        return [
            'id' => $cake->id,
            'name' => $cake->name,
            'slug' => $cake->slug,
            'price' => 'Rp '.number_format($cake->price, 0, ',', '.'),
            'tags' => $cake->category ? [$cake->category->name] : [],
            'image' => $cake->image ? asset('storage/'.$cake->image) : 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop',
        ];
    });

    $categories = Category::with(['cakes' => function ($query) {
        $query->latest()->limit(1);
    }])->get()->map(function ($cat) {
        $cake = $cat->cakes->first();

        $image = $cat->image
            ? asset('storage/'.$cat->image)
            : ($cake && $cake->image
                ? asset('storage/'.$cake->image)
                : 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop');

        return [
            'id' => $cat->id,
            'name' => $cat->name,
            'slug' => $cat->slug,
            'description' => 'Jelajahi koleksi '.$cat->name.' kami',
            'image' => $image,
        ];
    });

    $testimonials = Testimonial::latest()->take(10)->get()->map(function ($testimonial) {
        return [
            'id' => $testimonial->id,
            'name' => $testimonial->name,
            'message' => $testimonial->message,
            'rating' => $testimonial->rating,
            'image' => $testimonial->image ? asset('storage/'.$testimonial->image) : 'https://ui-avatars.com/api/?name='.urlencode($testimonial->name).'&background=random',
        ];
    });

    return inertia('Welcome', [
        'featuredCakes' => $cakes,
        'categories' => $categories,
        'testimonials' => $testimonials,
    ]);
})->name('home');
Route::get('/gallery', function () {
    $dbCakes = Cake::with('category')->get()->map(function ($cake) {
        return [
            'id' => $cake->id,
            'name' => $cake->name,
            'slug' => $cake->slug,
            'price' => $cake->price,
            'priceFormatted' => 'Rp '.number_format($cake->price, 0, ',', '.'),
            'category' => $cake->category ? $cake->category->name : 'Uncategorized',
            'image' => $cake->image ? asset('storage/'.$cake->image) : 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop',
        ];
    });

    $dbCategories = Category::all()->map(function ($cat) {
        return [
            'value' => $cat->name,
            'label' => $cat->name,
        ];
    });

    $categories = collect([['value' => 'All', 'label' => 'Semua']])->merge($dbCategories);

    return inertia('Gallery', [
        'categories' => $categories,
        'cakes' => $dbCakes,
        'selectedCategory' => request('category', 'All'),
    ]);
})->name('gallery');
Route::get('/gallery/{slug}', function ($slug) {
    $cake = Cake::with('category')->where('slug', $slug)->first();

    if (! $cake) {
        return inertia('CakeDetail', [
            'cake' => null,
            'relatedCakes' => [],
        ]);
    }

    $formattedCake = [
        'id' => $cake->id,
        'name' => $cake->name,
        'slug' => $cake->slug,
        'price' => $cake->price,
        'priceFormatted' => 'Rp '.number_format($cake->price, 0, ',', '.'),
        'category' => $cake->category ? $cake->category->name : 'Uncategorized',
        'image' => $cake->image ? asset('storage/'.$cake->image) : 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop',
        'longDescription' => $cake->description,
        'servings' => 'Sesuai pesanan',
    ];

    $relatedCakes = Cake::with('category')
        ->where('category_id', $cake->category_id)
        ->where('id', '!=', $cake->id)
        ->limit(4)
        ->get()
        ->map(function ($c) {
            return [
                'id' => $c->id,
                'name' => $c->name,
                'slug' => $c->slug,
                'price' => $c->price,
                'priceFormatted' => 'Rp '.number_format($c->price, 0, ',', '.'),
                'category' => $c->category ? $c->category->name : 'Uncategorized',
                'image' => $c->image ? asset('storage/'.$c->image) : 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop',
            ];
        });

    return inertia('CakeDetail', [
        'cake' => $formattedCake,
        'relatedCakes' => $relatedCakes,
    ]);
})->name('cake.detail');
Route::inertia('/custom-designer', 'CustomDesigner')->name('custom-designer');
