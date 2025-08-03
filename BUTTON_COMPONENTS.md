# Button Components Documentation

## Overview
Dokumentasi ini menjelaskan komponen-komponen tombol yang telah diupgrade dengan desain modern dan canggih.

## Components

### 1. Button.js (Main Button Component)
Komponen tombol utama dengan berbagai variant dan fitur canggih.

#### Props:
- `variant`: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost' | 'edit' | 'update'
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `disabled`: boolean
- `loading`: boolean
- `icon`: React element
- `children`: React node

#### Features:
- ✨ Gradient backgrounds
- 🎯 Hover scale effects
- 💫 Shimmer animation
- 🎨 Multiple variants
- ⚡ Loading states
- 🔧 Fully customizable

#### Usage:
```jsx
import Button from '@/components/Button'

<Button variant="edit" size="md" onClick={handleEdit}>
  Edit Data
</Button>
```

### 2. EditButton.js (Specialized Edit Button)
Komponen khusus untuk tombol edit dengan desain yang konsisten.

#### Props:
- `variant`: 'edit' | 'update' | 'save'
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `disabled`: boolean
- `loading`: boolean
- `icon`: React element (optional, has default icons)

#### Features:
- 🎨 Pre-configured edit variants
- 🔧 Default icons for each variant
- ⚡ Consistent styling
- 💫 Shimmer effects

#### Usage:
```jsx
import EditButton from '@/components/EditButton'

<EditButton variant="edit" onClick={handleEdit}>
  Edit
</EditButton>
```

### 3. SubmitButton.js (Dynamic Submit Button)
Komponen submit yang secara otomatis berubah berdasarkan state editing.

#### Props:
- `isEditing`: boolean - Determines button style and text
- `isSubmitting`: boolean - Shows loading state
- `editText`: string - Text when editing (default: 'Update')
- `saveText`: string - Text when creating (default: 'Simpan')
- `loadingText`: string - Text when submitting (default: 'Menyimpan...')

#### Features:
- 🔄 Auto-switching between edit/save modes
- ⚡ Built-in loading states
- 🎨 Dynamic gradient colors
- 🔧 Customizable text

#### Usage:
```jsx
import SubmitButton from '@/components/SubmitButton'

<SubmitButton 
  isEditing={editingItem !== null}
  isSubmitting={isSubmitting}
>
  {/* Text will be automatically determined */}
</SubmitButton>
```

## Design Features

### 🎨 Color Schemes
- **Edit Buttons**: Blue → Indigo → Purple gradient
- **Update Buttons**: Amber → Orange → Red gradient  
- **Save Buttons**: Emerald → Green → Teal gradient
- **Primary**: Emerald → Green → Teal gradient
- **Danger**: Red → Red → Pink gradient

### ✨ Animations
- **Hover Scale**: `transform: scale(1.05)`
- **Active Scale**: `transform: scale(0.95)`
- **Shimmer Effect**: Moving gradient overlay
- **Shadow Enhancement**: Elevated shadows on hover
- **Smooth Transitions**: 300ms duration

### 🎯 Interactive States
- **Default**: Base gradient with subtle shadow
- **Hover**: Enhanced gradient, larger shadow, scale up
- **Active**: Scale down effect
- **Disabled**: Reduced opacity, no transforms
- **Loading**: Spinner animation with loading text

## Implementation Examples

### Form Submit Button
```jsx
// Automatically handles edit vs create modes
<SubmitButton 
  isEditing={editingItem !== null}
  isSubmitting={isSubmitting}
  editText="Update Item"
  saveText="Create Item"
/>
```

### Table Action Buttons
```jsx
// Consistent edit buttons in tables
<EditButton 
  variant="edit" 
  size="sm" 
  onClick={() => handleEdit(item)}
>
  Edit
</EditButton>
```

### Modal Action Buttons
```jsx
// Large edit button in modals
<EditButton 
  variant="edit" 
  size="lg" 
  onClick={() => handleEdit(selectedItem)}
>
  Edit Item
</EditButton>
```

## Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 60+
- ✅ Safari 12+
- ✅ Edge 79+

## Performance Notes
- Uses CSS transforms for animations (GPU accelerated)
- Minimal JavaScript overhead
- Optimized for 60fps animations
- No external dependencies

## Accessibility
- ✅ Keyboard navigation support
- ✅ Focus ring indicators
- ✅ Screen reader compatible
- ✅ High contrast support
- ✅ Disabled state handling