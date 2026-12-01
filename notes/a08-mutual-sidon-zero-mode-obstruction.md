# A08: mutual-Sidon / Hilbert row information alone does not control the zero mode

Status: **PROVED abstract no-go + exact physical audit.**

This checkpoint addresses the current A09/A01 interface after main proved mutual-Sidon
energy for every pair of nonzero score rows.

## 1. Abstract two-point-row extremizer

Let there be (m) rows, each of size
[
N_g=2,
]
and normalize the total chord count by
[
n^2=2m.
]

Give row (g) two exact score frequencies
[
{omega_g,omega_g+T},
qquad T
e0.
]
Assume all exact frequencies are otherwise distinct.

Then
[
C_g(T)=C_g(-T)=1,
]
so the genuine reciprocal row normalization gives
[
W(T)
=
rac1{n^2}sum_grac{C_g(T)}{N_g}
=
rac1{n^2}rac m2
=
rac14.
]
Thus
[
sum_{t
e0}W(t)^2ge rac18.
]

At the same time every row is as small as possible and every exact score has
multiplicity one.

Now attach to each row any two distinct potential points (z_{g,0},z_{g,1})
in a sufficiently large finite plane. For every pair of rows there are only
four cross pairs, hence for the displacement multiplicity
[
r_{g,h}(d)
=
#{(i,j):z_{h,j}-z_{g,i}=d}
]
one automatically has
[
sum_d r_{g,h}(d)^2le16
ll N_gN_h.
]
So the full pairwise mutual-Sidon scale holds uniformly.

Equivalently, every pairwise mixed Fourier fourth moment has the correct
(O(q^2N_gN_h)) size.  Nevertheless the physical zero-mode carry is
perfectly coherent across all rows.

Therefore **no argument using only**

- row sizes;
- exact score multiplicity;
- reciprocal (1/N_g) normalization;
- pairwise mutual-Sidon energy;
- pairwise Hilbert / mixed fourth-moment bounds;

can control the A01 zero mode.

The missing input must be genuinely multirow and physical: the same roots,
the same cubic-difference map, or a trace-function/non-isomorphism statement
that couples the rows through their common coefficient vector.

## 2. The new critical-height physical obstruction is harmless for the zero mode

A08.17 supplies the first explicit critical-height active-row-sharp family:
[
v=(289,78,2809,2808),
qquad
A_0=(5661696,10893168,54336,2808).
]

The finite certificate at
[
p=10007
]
extracts (88) records and hence
[
n=352.
]
Using **all** (n(n-1)=123552) ordered physical cubic chords, not merely the
88 designated records, the exact row decomposition has:

- (10006) nonzero score rows;
- row sizes between (2) and (26);
- (381662) distinct nonzero exact carry values.

The exact row-normalized energy is
[
oxed{
sum_{t
e0}W_p(t)^2
=
rac{
65494980251507284215503
}{
27507082865835826378860134400
}
}
]
and numerically
[
2.38102239234	imes10^{-6}.
]
Since (n=352),
[
oxed{
n^2sum_{t
e0}W_p(t)^2
=
0.2950181985ldots
}
]
so this real critical-height model sits at the **(n^{-2})** scale, one full
factor below the required (n^{-1}) target.

The diagonal-in-row part is even smaller:
[
n^2 E_{m diag}=0.0736005933ldots.
]

The designated common affine level is also harmless:
[
W_p(p^3C_0)=2.16509835117	imes10^{-4}
=0.07621146ldots,n^{-1}.
]

## 3. Consequence

A08.17 proves that local active-row cardinality is sharply linear even at
critical height.  The present audit shows that this sharpness does **not**
propagate to the final normalized zero mode.

So the research boundary is now unusually clean:

1. sublinear active-row forcing is false;
2. pairwise mutual-Sidon / Hilbert information alone is insufficient;
3. the first actual critical-height sharp family nevertheless satisfies a
   much stronger (n^{-2})-scale row energy.

This strongly isolates the remaining source of gain as **common physical
cubic-difference provenance across many rows**.  That is exactly the extra
structure absent from the abstract two-point extremizer and present in the
real model.

Regression:
`experiments/a08_zero_mode_mutual_sidon_audit.py`.
