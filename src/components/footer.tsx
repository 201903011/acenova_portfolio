import { FC } from "react";
import {socialLinks} from "../data/socialLinks";
import Link from "next/link";

const AppFooter: FC = function () {
    

    return (
        <>
            <div className="text-center pt-12 pb-12">
                <Link
                    href="/"
                    className="mb-5 flex items-center justify-center text-2xl font-semibold text-gray-900 dark:text-white"
                >
                    Acenova Portfolio
                </Link>
                <span className="block text-center text-sm text-gray-500 dark:text-gray-400">
                    © 2021-2022&nbsp;
                    <Link href="/" className="hover:underline">
                        Acenova Portfolio
                    </Link>
                    . All Rights Reserved.
                </span>
                <ul className="mt-5 flex justify-center space-x-5">
                    {socialLinks.map((link, index) => {
                        const Icon = link.icon; // Dynamically render the icon
                        return (
                            <li key={index}>
                                <a
                                    href={link.href}
                                    className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                                    aria-label={link.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </>
    );
};

export default AppFooter;
