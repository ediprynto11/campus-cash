
"use client";

import { useEffect, useState, type FormEvent } from "react";

type Category = {
    id: number;
    name: string;
    description: string;
    maxAmount: string | number;
    isActive: boolean;
};

const tenors = [
    { months: 3, fee: 2 },
    { months: 6, fee: 4 },
    { months: 9, fee: 5 },
    { months: 12, fee: 7 },
];

const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);

export default function ApplyPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [categoryId, setCategoryId] = useState<number | null>(null);
    const [amount, setAmount] = useState(3000000);
    const [tenor, setTenor] = useState(6);
    const [purpose, setPurpose] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCategories() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "/api/admin/categories?activeOnly=true"
                );

                if (!response.ok) {
                    throw new Error("Gagal mengambil kategori pembiayaan.");
                }

                const data: Category[] = await response.json();

                setCategories(data);

                if (data.length > 0) {
                    setCategoryId(data[0].id);
                }
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Terjadi kesalahan saat mengambil kategori."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchCategories();
    }, []);

    const selectedCategory = categories.find(
        (category) => category.id === categoryId
    );

    const selectedTenor = tenors.find(
        (item) => item.months === tenor
    )!;

    const feeAmount = amount * (selectedTenor.fee / 100);
    const totalAmount = amount + feeAmount;
    const installment = totalAmount / tenor;

    const maxAmount = selectedCategory
        ? Number(selectedCategory.maxAmount)
        : 0;

    const isAmountValid =
        amount > 0 && amount <= maxAmount;

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!selectedCategory) {
            alert("Silakan pilih kategori pembiayaan.");
            return;
        }

        if (!isAmountValid) {
            alert("Nominal melebihi batas kategori pembiayaan.");
            return;
        }

        alert(
            "Simulasi berhasil! Fitur penyimpanan pengajuan belum tersedia."
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-6 md:px-8 md:py-9">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8">
                    {/* <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-600">
                        <span>Dashboard</span>
                        <span className="text-slate-400">/</span>
                        <span>Pengajuan</span>
                    </div> */}

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                        Ajukan Pembiayaan
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                        Lengkapi informasi kebutuhan pendidikan dan lihat
                        estimasi pembayaran sebelum mengirim pengajuan.
                    </p>
                </div>

                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                        <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                        <p className="text-sm text-slate-500">
                            Memuat kategori pembiayaan...
                        </p>
                    </div>
                ) : categories.length === 0 ? (
                    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                            +
                        </div>
                        <h2 className="font-semibold text-slate-800">
                            Belum ada kategori tersedia
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Saat ini belum ada kategori pembiayaan yang aktif.
                            Silakan coba kembali nanti.
                        </p>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3"
                    >
                        {/* Form utama */}
                        <div className="space-y-6 lg:col-span-2">

                            {/* Kategori */}
                            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                                <div className="mb-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                                            01
                                        </div>
                                        <div>
                                            <h2 className="font-semibold text-slate-900">
                                                Kategori Pembiayaan
                                            </h2>
                                            <p className="mt-1 text-xs text-slate-500">
                                                Pilih sesuai kebutuhan pendidikanmu.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    {categories.map((category) => {
                                        const isSelected =
                                            categoryId === category.id;

                                        return (
                                            <button
                                                key={category.id}
                                                type="button"
                                                onClick={() =>
                                                    setCategoryId(category.id)
                                                }
                                                className={`relative rounded-xl border p-4 text-left transition ${
                                                    isSelected
                                                        ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-100"
                                                        : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                                                }`}
                                            >
                                                <div className="mb-3 flex items-start justify-between gap-3">
                                                    <h3 className="font-semibold text-slate-800">
                                                        {category.name}
                                                    </h3>

                                                    <span
                                                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                                                            isSelected
                                                                ? "border-blue-600 bg-blue-600 text-white"
                                                                : "border-slate-300 text-transparent"
                                                        }`}
                                                    >
                                                        ✓
                                                    </span>
                                                </div>

                                                <p className="min-h-10 text-xs leading-5 text-slate-500">
                                                    {category.description}
                                                </p>

                                                <div className="mt-4 border-t border-slate-200/80 pt-3">
                                                    <p className="text-[11px] text-slate-500">
                                                        Maksimal pembiayaan
                                                    </p>
                                                    <p className="mt-1 text-sm font-semibold text-blue-700">
                                                        {formatRupiah(
                                                            Number(category.maxAmount)
                                                        )}
                                                    </p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </section>

                            {/* Detail pengajuan */}
                            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                                        02
                                    </div>
                                    <div>
                                        <h2 className="font-semibold text-slate-900">
                                            Detail Pengajuan
                                        </h2>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Masukkan nominal dan tujuan pembiayaan.
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    {/* Nominal */}
                                    <div>
                                        <label
                                            htmlFor="amount"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Nominal Pembiayaan
                                        </label>

                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
                                                Rp
                                            </span>
                                            <input
                                                id="amount"
                                                type="number"
                                                min="1"
                                                value={amount}
                                                onChange={(event) =>
                                                    setAmount(
                                                        Number(event.target.value)
                                                    )
                                                }
                                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                                                placeholder="Masukkan nominal"
                                            />
                                        </div>

                                        <div className="mt-2 flex flex-wrap justify-between gap-2">
                                            <p className="text-xs text-slate-500">
                                                Batas maksimal:{" "}
                                                <span className="font-medium text-slate-700">
                                                    {formatRupiah(maxAmount)}
                                                </span>
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                Dalam Rupiah
                                            </p>
                                        </div>

                                        {!isAmountValid && (
                                            <p className="mt-2 text-xs text-red-600">
                                                Nominal harus lebih dari Rp0 dan
                                                tidak boleh melebihi batas kategori.
                                            </p>
                                        )}
                                    </div>

                                    {/* Tenor */}
                                    <div>
                                        <label
                                            htmlFor="tenor"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Tenor Pembayaran
                                        </label>

                                        <select
                                            id="tenor"
                                            value={tenor}
                                            onChange={(event) =>
                                                setTenor(
                                                    Number(event.target.value)
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                                        >
                                            {tenors.map((item) => (
                                                <option
                                                    key={item.months}
                                                    value={item.months}
                                                >
                                                    {item.months} Bulan — Biaya
                                                    Layanan {item.fee}%
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Tujuan */}
                                    <div>
                                        <label
                                            htmlFor="purpose"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Tujuan Pengajuan
                                        </label>

                                        <textarea
                                            id="purpose"
                                            value={purpose}
                                            onChange={(event) =>
                                                setPurpose(event.target.value)
                                            }
                                            rows={4}
                                            placeholder="Jelaskan kebutuhan pembiayaan pendidikanmu..."
                                            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                                        />

                                        <p className="mt-2 text-xs text-slate-400">
                                            Jelaskan secara singkat dan jelas
                                            tujuan penggunaan pembiayaan.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Ringkasan simulasi */}
                        <aside className="space-y-5 lg:sticky lg:top-6">
                            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div className="bg-blue-600 p-5 text-white">
                                    <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
                                        <span>03</span>
                                        <span>Simulasi Pembayaran</span>
                                    </div>

                                    <p className="mt-5 text-xs text-blue-100">
                                        Estimasi cicilan per bulan
                                    </p>
                                    <h2 className="mt-1 text-2xl font-bold tracking-tight">
                                        {formatRupiah(installment)}
                                    </h2>
                                    <p className="mt-1 text-xs text-blue-100">
                                        Selama {tenor} bulan
                                    </p>
                                </div>

                                <div className="space-y-4 p-5">
                                    <div className="flex justify-between gap-3 text-sm">
                                        <span className="text-slate-500">
                                            Pokok pembiayaan
                                        </span>
                                        <span className="font-medium text-slate-800">
                                            {formatRupiah(amount)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between gap-3 text-sm">
                                        <span className="text-slate-500">
                                            Biaya layanan ({selectedTenor.fee}%)
                                        </span>
                                        <span className="font-medium text-slate-800">
                                            {formatRupiah(feeAmount)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between gap-3 text-sm">
                                        <span className="text-slate-500">
                                            Tenor
                                        </span>
                                        <span className="font-medium text-slate-800">
                                            {tenor} bulan
                                        </span>
                                    </div>

                                    <div className="border-t border-dashed border-slate-200 pt-4">
                                        <div className="flex justify-between gap-3">
                                            <span className="text-sm font-semibold text-slate-700">
                                                Total pembayaran
                                            </span>
                                            <span className="text-sm font-bold text-blue-700">
                                                {formatRupiah(totalAmount)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="rounded-xl bg-blue-50 p-3">
                                        <p className="text-xs leading-5 text-blue-700">
                                            Simulasi ini menggunakan biaya
                                            layanan flat satu kali berdasarkan
                                            pokok pembiayaan. Nilai masih berupa
                                            konfigurasi contoh prototype.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <button
                                type="submit"
                                disabled={
                                    !selectedCategory ||
                                    !isAmountValid ||
                                    !purpose.trim()
                                }
                                className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                            >
                                Kirim Pengajuan
                            </button>

                            <p className="text-center text-xs leading-5 text-slate-400">
                                Pastikan data pengajuan sudah benar sebelum
                                melanjutkan.
                            </p>
                        </aside>
                    </form>
                )}
            </div>
        </main>
    );
}
