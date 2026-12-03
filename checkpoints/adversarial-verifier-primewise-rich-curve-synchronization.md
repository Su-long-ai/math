# Adversarial verifier — primewise rich modular curves synchronize by higher-order subset intersection

**Status:** proved combinatorial synchronization theorem. Combined with the evaluation-determinant exactification checkpoint, it turns a sufficiently large bank of primewise rich modular curve subsets into a power-large exact characteristic-zero carrier.

The previous exactification theorem assumes the same physical chord set lies on a degree-(D) modular curve for several primes. The current B09/A02 incidence branch instead naturally gives, for each prime (p), a possibly different rich subset
[
S_psubseteq S,
qquad
|S_p|ge alpha K
]
of one common physical chord universe
[
|S|=K.
]

This note pays the subset-selection entropy.

---

## 1. Prime-point incidence degrees

Let
[
mathcal P={p_1,ldots,p_J}
]
be distinct primes.

For every physical point
[
xin S
]
define its prime degree
[
d_x
=
#{pinmathcal P:xin S_p}.
	ag{1}
]

Since every prime subset has size at least (alpha K),
[
sum_{xin S}d_x
=
sum_{pinmathcal P}|S_p|
ge
alpha KJ.
	ag{2}
]

---

## 2. Count common subsets of (r) distinct primes

Fix an integer
[
1le rle J.
]

For one (r)-element prime subset
[
Qsubsetmathcal P
]
write
[
I_Q
=
left|
igcap_{pin Q}S_p
ight|.
	ag{3}
]

Double counting gives
[
sum_{substack{Qsubsetmathcal P\|Q|=r}}
I_Q
=
sum_{xin S}
inom{d_x}{r}.
	ag{4}
]

The discrete function
[
dmapsto inom dr
]
is convex on the nonnegative integers. Therefore, with the standard convex interpolation if (alpha J) is not integral,
[
sum_{xin S}
inom{d_x}{r}
ge
K
inom{alpha J}{r}.
	ag{5}
]

Consequently some (r)-tuple (Q) satisfies
[
oxed{
I_Q
ge
K,
rac{inom{alpha J}{r}}
     {inom Jr}.
}
	ag{6}
]

If
[
alpha Jge2r,
	ag{7}
]
then termwise
[
rac{alpha J-j}{J-j}
ge
racalpha2
qquad
(0le j<r),
]
so
[
oxed{
I_Q
ge
Kleft(racalpha2ight)^r.
}
	ag{8}
]

Thus a bank of primewise (alpha)-rich subsets always contains (r) primes with a power-large common physical subset, provided the bank is large enough to make (alpha J) exceed (r).

No randomness or independence assumption is used.

---

## 3. Add degree-(D) modular curves

Assume now that for every prime
[
pinmathcal P
]
there exists a nonzero modular polynomial
[
g_pinmathbf F_p[X,Y],
qquad
deg g_ple D,
]
such that
[
S_psubseteq{g_p=0}.
	ag{9}
]

Choose the (r) primes (Q) given by (8) and put
[
S_*=
igcap_{pin Q}S_p.
]
Then
[
|S_*|
ge
K(alpha/2)^r,
	ag{10}
]
and the **same actual integer point set** (S_*) lies on a degree-(D) modular curve for every prime in (Q).

Let
[
N_D=inom{D+2}{2},
qquad
Sigma_D=rac{D(D+1)(D+2)}3.
	ag{11}
]

If the chord coordinates have absolute value at most (M) and
[
oxed{
prod_{pin Q}p
>
N_D!,M^{Sigma_D},
}
	ag{12}
]
the evaluation-determinant theorem forces a nonzero
[
Ginmathbf Z[X,Y],
qquad
deg Gle D,
]
with
[
oxed{
G(x)=0
quad	ext{for every }xin S_*.
}
	ag{13}
]

Therefore:

> **Primewise-rich synchronization + exactification.**  
> If (J) primes each carry an (alpha)-fraction of the same physical chord universe on some degree-(D) modular curve, (alpha Jge2r), and some (r)-prime product exceeds the evaluation-minor height, then at least
> [
> K(alpha/2)^r
> ]
> actual chords lie on one characteristic-zero degree-(D) curve.

The modular curves may have completely unrelated coefficients.

---

## 4. Uniform prime scale

If every prime in the bank satisfies
[
pge P,
]
it is enough that
[
oxed{
P^r
>
N_D!,M^{Sigma_D}.
}
	ag{14}
]

Thus the required number of synchronized primes is the smallest fixed (r) above the height ratio
[
r
>
rac{Sigma_Dlog M+O_D(1)}
     {log P}.
	ag{15}
]

Examples.

### Degree one

[
D=1,quad
N_1=3,quad
Sigma_1=2.
]

At prime scale
[
Pasymp M,
]
three primes certainly suffice uniformly for the affine determinant height, and two suffice once the constant/product margin is explicit.

The common exact-line subset has size
[
gg
alpha^rK.
]

### Degree two

[
D=2,quad
N_2=6,quad
Sigma_2=8.
]

At
[
Pasymp M
]
one needs only a fixed number (r>8) of primes. The entropy cost is then the fixed power
[
alpha^r.
]

For fixed degree (D), (r) is always fixed at a prime scale polynomially comparable to (M).

---

## 5. Insert the current B09/A02 rich-component exponents

The boundary-square incidence theorem gives, on a dangerous fixed-power branch,
[
m_{Gamma_p}
ge
K^{1-3eta-o(1)}.
	ag{16}
]

So one may take
[
alpha
=
K^{-3eta-o(1)}.
	ag{17}
]

If the same physical chord universe is available for a bank of
[
J
ge
K^{3eta+o(1)}
	ag{18}
]
good primes, then for any fixed (r) satisfying (14),
[
alpha Jge2r
]
after a harmless constant enlargement.

The common exact carrier then contains
[
oxed{
|S_*|
ge
K^{1-3eta r-o(1)}.
}
	ag{19}
]

Hence the exact subset remains polynomially large whenever
[
3eta r<1.
	ag{20}
]

If an existing exact-carrier theorem only needs above-square-root occupancy, it is enough to choose
[
oxed{
3eta r<rac12.
}
	ag{21}
]

This makes the parameter tradeoff completely explicit.

---

## 6. Two-sided version

Suppose at each prime both ports have rich modular subsets
[
L_psubseteq L,
qquad
R_psubseteq R
]
with
[
|L_p|gealpha_L|L|,
qquad
|R_p|gealpha_R|R|.
]

Apply the synchronization argument to the **pair universe**
[
L	imes R
]
with subsets
[
T_p=L_p	imes R_p.
]
Then
[
|T_p|
ge
alpha_Lalpha_R|L||R|.
]

For (r) primes with
[
alpha_Lalpha_R Jge2r
]
one obtains a common pair subset of size
[
gg
(alpha_Lalpha_R/2)^r|L||R|.
]

This is useful if the exact downstream theorem requires the two ports to be synchronized on the same prime set.

If separate exact carriers on the two ports suffice, applying the one-port theorem twice is cheaper.

---

## 7. Weighted variant: what remains

The current scalar proof carries reciprocal-row weights rather than uniform point counts.

The unweighted theorem applies after a dyadic regularization on physical chord weight, provided each prime's rich component contains a fixed fraction of the dyadic mass and the underlying dyadic universe is common.

More generally one wants a weighted form:
[
sum_{xin S_p}w_x
ge
alphasum_{xin S}w_x.
]
Sampling a point according to (w_x) and repeating the same convexity argument yields a weighted common-intersection statement at the level of expected mass, but a durable scalar application must keep track of how the original outer-record weights push to chord weights.

That pushforward is the remaining normalization audit.

---

## 8. Failure mode: insufficient prime-bank size

The theorem also quantifies the obstruction.

If
[
Jllalpha^{-1},
]
the primewise rich subsets can be nearly disjoint and no fixed (r)-fold intersection need be large.

For the current
[
alpha=K^{-3eta},
]
a bank of only (K^{o(1)}) primes cannot automatically synchronize a fixed-power rich subset.

Thus a claim of cross-prime exactification must state the actual bank size; “many primes” is not enough.

This is the same entropy phenomenon as the five-root attached-prime-pair obstruction, now at the modular-curve level.

---

## 9. Verifier verdict

**PROVED**

If
[
|S_p|gealpha K
]
for (J) primewise rich modular curve subsets of one common physical universe and
[
alpha Jge2r,
]
then some (r) primes share at least
[
K(alpha/2)^r
]
actual points.

Combined with
[
prod_{pin Q}p>N_D!M^{Sigma_D},
]
those common points lie on one exact degree-(D) carrier.

**LIVE P0**

For the actual B09/A02 branch, prove that the rich modular components occur across a sufficiently large bank of original/attached primes on one common weighted chord universe.

The modular coefficient exactification problem itself is then solved.
