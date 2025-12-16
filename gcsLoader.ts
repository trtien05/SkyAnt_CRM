export default function gcsLoader({ src }: { src: string }) {

    if (src.startsWith('https://')) {
        return src;
    }
    return `${process.env.NEXT_PUBLIC_STORAGE_URL}/${src}`;
}
