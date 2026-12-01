# A02 — per-prime heavy mass and colored same-level switching transfer

**Status: PROVED strengthening of the existing one-prime heavy-mass inverse.**

The one-prime \(\ell^2\) inverse is usually quoted as a lower bound for the
**total** heavy four-root mass over a whole first-prime band.  Its actual
Parseval proof gives a stronger distribution statement: on a dyadic Fourier
band that really contributes above the fifth scale, almost every usable first
prime must itself carry a large heavy output mass.

Combining that per-prime statement with the bounded number of large prime
divisors of one scalar level gives the colored same-level cross-switch mass
that the A02/A03/A04 interface needs.

## 1. Setup from the one-prime inverse

Use the notation and the already-proved construction in
\`notes/one-prime-ell2-heavy-mass-inverse.md\`.

Let
\[
E_\lambda=\{\alpha:\lambda n\le |F(\alpha)|<2\lambda n\},
\]
where
\[
n^{-\sigma}\le\lambda\le1,\qquad \sigma<1/5.
\]
Assume the actual dyadic band contributes
\[
\int_{E_\lambda}|F(\alpha)|^8\,d\alpha
\ge n^{5+\delta}.
\tag{1}
\]

Take
\[
L=\lambda^4 n^{1+\delta/2}.
\tag{2}
\]
The first primes lie in a fixed-ratio interval at
\[
P\asymp \frac{\lambda^4 n^2}{D},
\tag{3}
\]
where the nonzero binary score multiplicity satisfies \(D=M^{o(1)}\).
The number of usable primes after the standard root-residue cleanup is
\[
N_{\mathcal P}
\gg
\frac{\lambda^4 n^2}{D\log n}.
\tag{4}
\]

For each such prime \(p\), the conditioned first walk has pointwise size
\[
\gg\lambda^4
\]
on the same measurable subset \(E'\subset E_\lambda\), with
\[
|E'|\ge \frac12|E_\lambda|.
\]
Every output is a genuine ordered four-distinct record, every output atom has
positive base weight at most \(1/n^2\), and all the generic first-prime
secant deletions may be imposed before the argument below.

## 2. Almost every first prime must have large heavy deletion

For one retained prime \(p\), let \(d_p\) be the positive base weight of the
outputs whose exact scalar level \(t\) has
\[
c_t>L.
\tag{5}
\]
Call \(p\) **light-deletion** when
\[
d_p<c_0\lambda^4
\tag{6}
\]
for a sufficiently small fixed \(c_0>0\).

On a light-deletion prime, delete the heavy outputs.  The remaining test
\(V_p\) is still pointwise
\[
|V_p|\gg\lambda^4
\quad\text{on }E',
\]
has spectrum in \(p\mathbb Z\setminus\{0\}\), and every exact scalar atom has
weight at most \(L/n^2\).  Hence
\[
\|V_p\|_2^2\ll L/n^2.
\tag{7}
\]

Let \(G\) be the number of light-deletion primes.  Averaging only over these
\(G\) primes and using the same bounded spectral overlap as in the original
one-prime proof gives
\[
\lambda^8 |E'|
\ll
\frac{L}{n^2G}.
\tag{8}
\]

But (1) and the upper edge \(2\lambda n\) of the dyadic band give
\[
|E'|
\gg
\lambda^{-8}n^{-3+\delta}.
\tag{9}
\]
Substitution into (8) yields
\[
\boxed{
G\ll L n^{1-\delta}
=
\lambda^4 n^{2-\delta/2}.
}
\tag{10}
\]

Comparing with (4),
\[
\frac{G}{N_{\mathcal P}}
\ll
D(\log n)n^{-\delta/2}
=o(1).
\tag{11}
\]

Therefore **all but an \(o(1)\) fraction of the first primes are
heavy-deletion primes**.

For such a prime, \(d_p\gg\lambda^4\).  Since each actual output atom has
weight at most \(1/n^2\), the number \(H_p\) of heavy four-distinct outputs
carried by that single prime satisfies
\[
\boxed{
H_p\gg \lambda^4 n^2.
}
\tag{12}
\]

This is stronger than the previously recorded global heavy-mass conclusion:
the heavy mass cannot be concentrated on a short exceptional subset of the
first-prime band.

## 3. Count heavy level colors

For a prime \(p\), let
\[
V_p
=
\#\{t:\ c_t>L,\ p\mid t,\ \text{the \(p\)-marked output family uses }t\}.
\tag{13}
\]

Every heavy level contains more than \(L\) full records, so the total number
of heavy exact levels is at most
\[
n^4/L.
\tag{14}
\]
Every nonzero scalar level has polynomial height \(O_P(M^3)\), while the
first-prime scale (3) is polynomially large.  Hence one \(t\ne0\) is divisible
by only \(O_{P,\sigma,\delta}(1)\) primes from the first-prime band.

Consequently
\[
\boxed{
\sum_{p\in\mathcal P}V_p
\ll
\frac{n^4}{L}.
}
\tag{15}
\]

No equidistribution of levels among primes is assumed.

## 4. Colored same-level pair mass

Let \(m_{p,t}\) be the number of heavy \(p\)-marked records on level \(t\), and
define the same-color, same-level ordered pair mass
\[
T_{\rm col}
=
\sum_{p\in\mathcal P}\sum_t m_{p,t}^2.
\tag{16}
\]

For the \(N_{\mathcal P}-o(N_{\mathcal P})\) heavy-deletion primes,
\[
\sum_t m_{p,t}=H_p\gg\lambda^4n^2.
\]
Titu Andreescu / Cauchy over the \((p,t)\) cells and (15) gives
\[
T_{\rm col}
\ge
\frac{
\left(\sum_p H_p\right)^2
}{
\sum_p V_p
}.
\tag{17}
\]
Using (4), (12), (15), and (2),
\[
\sum_pH_p
\gg
\frac{\lambda^8n^4}{D\log n},
\]
hence
\[
\boxed{
T_{\rm col}
\gg
\frac{
\lambda^{20}n^{5+\delta/2}
}{
D^2(\log n)^2
}.
}
\tag{18}
\]

Thus for fixed-ratio amplitude \(\lambda\asymp1\),
\[
\boxed{
T_{\rm col}\ge n^{5+\delta/2-o(1)}.
}
\tag{19}
\]

Each pair counted by (16) consists of two actual records on the same exact
scalar level and carrying the same real first-prime color.  It therefore
admits A02's colored cross-switch and A03's centered mixed-resultant label.

A scalar level can have only \(O(1)\) first-prime colors, so the possible
multiple counting across colors is itself bounded.

## 5. Eight-root-distinct transfer

A05's weighted shared-endpoint absorption shows that all same-level pairs
with a shared physical endpoint cost only
\[
M^\eta n^5.
\tag{20}
\]
The diagonal pair \(r=r'\) is smaller still.

Therefore whenever
\[
\lambda^{20}n^{\delta/2}\ge n^\varepsilon
\tag{21}
\]
for some fixed \(\varepsilon>0\), the lower bound (18) remains power-large
after deleting every shared-endpoint pair.

In particular this holds on every fixed-ratio band.  Hence the fixed-ratio
counterexample branch forces
\[
n^{5+\delta/2-o(1)}
\]
**eight-root-distinct, same-level, same-first-prime colored cross-switches**.

For a shrinking amplitude \(\lambda=n^{-\theta}\), the colored exponent in
(18) is
\[
5+\frac\delta2-20\theta.
\tag{22}
\]
The present transfer beats the fifth-scale shared-endpoint error precisely
when
\[
\theta<\delta/40
\tag{23}
\]
(up to subpower margins).  This boundary is recorded rather than hidden.

## 6. Interface with A03's centered mixed resultant

On a pure-cubic same-level cross-switch, A03's centered label is
\[
W_\square=9cd,
\]
where \(c,d\) are A02's row/column square-defect increments.

A03 has already proved
\[
N_{\rm same}(W)\ll M^\eta n^4
\tag{24}
\]
for every exact integer \(W\), including \(W=0\).

Therefore (18) immediately forces at least
\[
\boxed{
\frac{
\lambda^{20}n^{1+\delta/2}
}{
M^\eta D^2(\log n)^2
}
}
\tag{25}
\]
distinct exact centered values on the colored same-prime family.

At fixed ratio this is
\[
n^{1+\delta/2-o(1)}.
\tag{26}
\]

This closes the **mass-transfer** side of the A02/A03 colored-switching
interface.  It does not yet prove that those exact \(W\)'s are well dispersed
**modulo their assigned prime colors**.  That modular concentration question
is now the remaining step.

## 7. What is now ruled out

A fixed-ratio counterexample cannot evade the centered mixed-resultant
machinery by saying that:

* heavy records exist only globally but not prime-by-prime;
* almost all first primes carry too little heavy mass to form same-level
  switches;
* colored switching loses the entire power surplus;
* the colored family can concentrate on a sublinear exact menu of centered
  \(W\)-values.

All four possibilities are excluded by (12), (18), and (25).

The surviving obstruction is narrower:

> many exact centered values, distributed across many real first primes, may
> still collapse into too few residue classes modulo their **own assigned**
> prime.

That is the next A02 target.
