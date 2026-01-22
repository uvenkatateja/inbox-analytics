import { Avatar as ShadcnAvatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AVATAR_COLORS } from '@/lib/email-utils';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';
import { LucideIcon, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { forwardRef } from 'react';

// Avatar Component
interface AvatarProps {
    initials: string;
    src?: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    colorIndex?: number;
}

export const Avatar = ({ initials, src, size = 'md', className, colorIndex = 0 }: AvatarProps) => {
    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-12 h-12 text-base',
    };

    const bgColor = AVATAR_COLORS[colorIndex % AVATAR_COLORS.length];

    return (
        <ShadcnAvatar className={cn(sizeClasses[size], className, src ? "" : bgColor)}>
            <AvatarImage src={src} alt={initials} />
            <AvatarFallback className={cn("text-white font-semibold", !src && bgColor)}>
                {initials}
            </AvatarFallback>
        </ShadcnAvatar>
    );
};

// Icon Button Component
interface IconButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
    icon: LucideIcon;
    label?: string;
    active?: boolean;
    size?: 'sm' | 'md';
    badge?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ icon: Icon, label, active, size = 'md', badge, className, disabled, ...props }, ref) => {
        const sizes = { sm: 'p-1.5 sm:p-2', md: 'p-2 sm:p-2.5' };

        return (
            <motion.button
                ref={ref}
                whileHover={disabled ? undefined : { scale: 1.05 }}
                whileTap={disabled ? undefined : { scale: 0.95 }}
                disabled={disabled}
                className={cn(
                    'hover:bg-secondary rounded-lg transition-colors relative disabled:opacity-40',
                    sizes[size],
                    active && 'bg-secondary',
                    className
                )}
                {...props}
            >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                {label && <span className="text-sm text-foreground ml-2">{label}</span>}
                {badge && <span className="absolute top-1 right-1 w-2 h-2 bg-foreground rounded-full" />}
            </motion.button>
        );
    }
);
IconButton.displayName = 'IconButton';

// Nav Item Component
interface NavItemProps {
    icon: LucideIcon;
    label: string;
    active?: boolean;
    badge?: number;
    onClick?: () => void;
}

export const NavItem = ({ icon: Icon, label, active, badge, onClick }: NavItemProps) => (
    <motion.button
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all',
            active
                ? 'bg-sidebar-active text-sidebar-active-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent'
        )}
    >
        <Icon className="w-5 h-5 shrink-0" />
        <span className="flex-1 text-left text-sm font-medium">{label}</span>
        {badge && (
            <span className="px-2 py-0.5 text-xs font-medium bg-sidebar-active text-sidebar-active-foreground rounded-full">
                {badge}
            </span>
        )}
    </motion.button>
);

// Section Label Component
export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <p className="px-4 mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {children}
    </p>
);

// App Integration Item
interface AppItemProps {
    name: string;
    color: string;
}

export const AppItem = ({ name, color }: AppItemProps) => (
    <motion.button
        whileHover={{ x: 2 }}
        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
    >
        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
        <span className="text-sm truncate">{name}</span>
    </motion.button>
);

// Toolbar Button
interface ToolbarButtonProps {
    icon: LucideIcon;
    label?: string;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}

export const ToolbarButton = ({ icon: Icon, label, onClick, disabled, className }: ToolbarButtonProps) => (
    <motion.button
        whileHover={disabled ? undefined : { scale: 1.05 }}
        whileTap={disabled ? undefined : { scale: 0.95 }}
        onClick={onClick}
        disabled={disabled}
        className={cn(
            'flex items-center gap-2 px-3 py-1.5 hover:bg-secondary rounded-lg transition-colors disabled:opacity-40',
            className
        )}
    >
        <Icon className="w-4 h-4 text-muted-foreground" />
        {label && <span className="text-sm text-foreground hidden sm:inline">{label}</span>}
    </motion.button>
);

// Search Input Component
interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export const SearchInput = ({ value, onChange, placeholder = 'Search...' }: SearchInputProps) => (
    <div className="relative flex-1 group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-foreground transition-colors" />
        <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-secondary/50 rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-all"
        />
        {value && (
            <button
                onClick={() => onChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full"
            >
                <X className="w-3 h-3 text-muted-foreground" />
            </button>
        )}
    </div>
);
