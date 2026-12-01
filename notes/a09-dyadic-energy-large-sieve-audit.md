# A09 — dyadic energy large sieve and exact residual attachment audit

Status: **PROVED adaptation / CONDITIONAL attachment**.

This note is not a literature summary.  It extracts a version of an external theorem that is actually adapted to the arbitrary dyadic modulus sets occurring in this repository, proves the adaptation, and records the exact reason it does or does not attach to the live residual.

## 1. External input

Baker--Munsch--Shparlinski, *Additive energy and a large sieve inequality for sparse sequences*, Mathematika 68 (2022), arXiv:2103.12659, prove a sparse-moduli large sieve in terms of additive energy.  Their Theorem 1.1 is stated for an increasing sequence
\[
m_j=j^{\alpha+o(1)}
\]
and its initial segment.  The mechanism in their Lemma 2.6 is a local Farey-cluster count controlled by
\[
E^+(\mathcal M)
 =\#\{m_1+m_2=m_3+m_4\}
\]
and
\[
E_*^+(\mathcal M)
 =\max_{h\ne0}\#\{m_1+m_2=m_3+m_4+h\}.
\]

Source: https://arxiv.org/abs/2103.12659

The growth assumption is not needed for the local argument when the moduli have already been dyadically localized.

## 2. Arbitrary dyadic-set version

Let \(\mathcal M\) be any finite set of distinct positive integers contained in
\[
R\le m\le2R.
\]
Let \(N\ge R\), put
\[
V=1+R^2/N,
\]
and define the reduced Farey family
\[
\mathcal F(\mathcal M)
 =\{a/m\pmod1:m\in\mathcal M,\ (a,m)=1\}.
\]
For an interval \(I\subset\mathbb Z\) of \(N\) consecutive integers and coefficients \(c_n\), write
\[
S(x)=\sum_{n\in I}c_ne(nx).
\]

### Lemma (dyadic energy large sieve)

Uniformly in \(\mathcal M,R,N\),
\[
\max_{x\in\mathcal F(\mathcal M)}
 \#\{y\in\mathcal F(\mathcal M):\|x-y\|_{\mathbb R/\mathbb Z}\le N^{-1}\}
\ll
 E^+(\mathcal M)^{1/4}
 +V^{1/4}E_*^+(\mathcal M)^{1/4}.
\tag{1}
\]
Consequently
\[
\sum_{m\in\mathcal M}\ \sum_{a\bmod m}^{*}|S(a/m)|^2
\ll
N\left(
 E^+(\mathcal M)^{1/4}
 +V^{1/4}E_*^+(\mathcal M)^{1/4}
\right)
\sum_{n\in I}|c_n|^2.
\tag{2}
\]
The constants are absolute.  In particular no regular growth law for the ordered moduli is required.

### Proof of (1)

Fix \(x=a_0/m_0\), with \((a_0,m_0)=1\), and a nearby
\(y=b/m\).  After choosing the representative across the circle boundary,
\[
z=a_0m-bm_0
\]
is an integer with
\[
|z|\ll R^2/N\ll V,
\]
and
\[
a_0m\equiv z\pmod{m_0}.
\tag{3}
\]
Because \(N\ge R\), for one denominator \(m\asymp R\) there are only
\(O(1)\) possible nearby numerators \(b\).  Thus it is enough to count the
pairs \((m,z)\) obeying (3).

Suppose their number is \(T\).  Expand \(T^4\), with four pairs
\((m_i,z_i)\), and put
\[
D=m_1+m_2-m_3-m_4,qquad
w=z_1+z_2-z_3-z_4.
\]
Then
\[
a_0D\equiv w\pmod{m_0},qquad |w|\ll V.
\tag{4}
\]
For fixed \(w\), invertibility of \(a_0\bmod m_0\), together with
\(|D|=O(R)\) and \(m_0\asymp R\), leaves only \(O(1)\) possible exact
integers \(D\).  The case \(D=0\) can occur for only \(O(1)\) values of
\(w\), since then \(m_0\mid w\) and \(|w|=O(V)=O(R)\).  It contributes
\(O(E^+(\mathcal M))\).  All \(D\ne0\) contribute
\[
O(VE_*^+(\mathcal M)).
\]
Hence
\[
T^4\ll E^+(\mathcal M)+VE_*^+(\mathcal M),
\]
which proves (1).

For (2), color the points of \(\mathcal F(\mathcal M)\) into
\(O(\mathcal M_N)\) classes that are \(1/N\)-separated, where
\(\mathcal M_N\) is the left side of (1).  The classical separated-point
large sieve gives \(O(N)\sum|c_n|^2\) on every class.  Summing the classes
and using (1) proves (2).

This is exactly the BMS local-density mechanism with the sequence-growth
bookkeeping removed after dyadic localization.

## 3. Mapping to the live resultant variables

On a genuine four-root record at scalar level \(t\), the repository uses
\[
R=(x-y)(x-z)(w-y)(w-z)\ne0.
\]
The current heavy-level theorem gives:
- pointwise fixed-\((t,R)\) multiplicity \(M^{o(1)}\);
- effective resultant support at least \(n^{1+\delta/2-o(1)}\) on every
  trimmed heavy level;
- small \(R-R'\), small reduced resultant cofactors and cross-gap-dividing
  partner resultants have already been paid.

Thus (2) is genuinely suited to an arbitrary dyadic subset of achieved
resultants: it does **not** require the false/unsupported premise that the
resultants form a regular sequence.

However the current signed dominant-prime extraction is on ordinary-gap
profiles
\[
\sum_h b_d(h)e(jh/p)
\]
with an independent prime denominator \(p\).  Its synchronized tag is
\[
p\mid d-h_1h_s
\]
(and in the three-tag version the other independent primes divide two
cofactor differences).  The Fourier denominator is not the resultant.
Therefore (2) cannot presently replace the Montgomery--Vaughan prime large
sieve used there.

### Exact missing bridge

A direct attachment would follow from either of the following genuinely new
statements:

1. a residual-preserving transform producing a Fourier family
   \(e(a\Phi/R)\) (or denominator a divisor/cofactor of \(R\)) from the
   first-prime marked survivor; or
2. a theorem turning the achieved resultant energy into a bound for the
   existing ordinary-gap prime variance without inserting an ambient
   \(M\)-loss.

Without such a bridge, claiming that the BMS theorem closes the signed
residual would identify two different moduli and is invalid.

## 4. Reiher--Schoen BSG audit

Reiher--Schoen, *Note on the Theorem of Balog, Szemeredi, and Gowers*,
Combinatorica 44 (2024), prove that
\[
E(A)\ge |A|^3/K
\]
gives \(A'\subseteq A\) with
\[
|A'|\ge(1-\varepsilon)K^{-1/2}|A|,
\qquad
|A'-A'|\ll_\varepsilon K^4|A'|.
\]

Source: https://arxiv.org/abs/2308.10245

This is **already the exact theorem used** in
\(\texttt{notes/independent-prime-stride-inverse.md}\): the same-prime
compressed score support \(C_p\) is fed into Reiher--Schoen with
\(K=D^4n^{14\delta}\), yielding a subset of size at least
\(n^{2-11\delta}/P\).

The downstream rank-two analysis in
\(\texttt{notes/dominant-prime-compressed-partner-cuts.md}\) then obtains
\[
\text{lower double shifts}\asymp n^{4-o(1)}/P^3
\]
but only
\[
\text{available arithmetic upper}\ll n^{4+o(1)}/P^2.
\]
Hence even the optimal \(K^{-1/2}\) BSG output leaves a full factor \(P\).
Re-citing or re-proving BSG cannot shrink this residual.

## 5. Polynomial-image energy audit

Kerr--Mohammadi--Shparlinski, *Additive Energy of Polynomial Images*,
SIAM J. Discrete Math. 38 (2024), treats \(f(\mathcal I)\bmod m\) for a
**consecutive interval** \(\mathcal I=\{1,\ldots,H\}\).

Source: https://doi.org/10.1137/23M1582941

The live compressed set is generated by actual sparse root rows:
for \(x=y+pk\),
\[
\frac{x^3-y^3}{p}
=3y^2k+3ypk^2+p^2k^3,
\]
where the allowed \(k\)'s are the sparse memberships inherited from \(A\),
and \(y\) also varies over actual roots.  There is no interval hypothesis
for these \(k\)'s.  The theorem therefore does not imply the desired
\[
E(C_p\bmod p^2)
\ll |C_p|^{2+o(1)}+|C_p|^4/p^{2-o(1)}.
\]
This candidate is rejected unless an additional dense-row/interval
extraction is proved.

## 6. Current highest-yield external target

Search for a theorem that controls additive energy / incidences of the sparse
two-variable polynomial image
\[
(y,k)\longmapsto 3y^2k+3ypk^2+p^2k^3\pmod{p^2}
\]
for arbitrary sparse actual subsets, or a finite-valuation-ring incidence
theorem strong enough at the row sizes forced in the same-prime inverse.

That target attaches directly to the explicit missing estimate in
\(\texttt{notes/independent-prime-stride-inverse.md}\), unlike generic
polynomial-image results for intervals.
