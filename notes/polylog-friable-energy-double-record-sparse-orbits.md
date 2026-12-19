# A double-record bound on actual sparse angular orbits

19 December 2026 UTC. **A payment inside a marked positive
receiver. The dense or additively crowded angular remainder
is not bounded here, and S01 remains open.** An actual divisor
of the edge gap allows a second residue record at an exact
cost. Its cost and the full divisor menu can be paid on
sparse angular orbits, or on larger orbits with low weighted
additive energy.

## 1. The actual second residue record and its price

Freeze \(L=\log V\), \(y\ll L^{3/2}\), and the old squarefree
palette \(B\). Write \(A(H)=A_B(H)\), \(N(H)=|A(H)|\), and
\(F=F_H=\sum_{x\in A(H)} e(x\theta)\) on the real circle.
Use the genuine height measure \(d\mu=H^{-\lambda}dH/H\),
\(2/3<\lambda<3/4\). Let \(\mathcal Q\) be the fixed
original finite set of missing-prime product moduli and
\(W(h)=\sum_{q\in\mathcal Q}1_{q\mid h}\). All \(q\)'s and
their actual incidences remain unchanged. Set
\[
  {\cal E}^+=\sum_{q\in\mathcal Q}\int_1^V E_q(F_H)\,d\mu(H),
       \qquad E_q(G)=\|P_q|G|^2\|_2^2 ,
\]
where \(P_\ell U(\theta)=\ell^{-1}\sum_{i\bmod\ell}
U(\theta+i/\ell)\), and the angle norm uses Haar measure.
In particular \({\cal E}^+\) includes the actual marked
zero term.

Take a **predetermined** old prime band
\(\mathcal I\subseteq B\cap[P,2P]\), \(P=L^b\), with
\(b\le1.5+O(1/\log L)\). The actual band primes dividing
\(h\) are counted by \(D_\mathcal I(h)\).
Put \(D_0=\lfloor L^a\rfloor,\ j=\lfloor L^\rho\rfloor\)
for fixed \(0<\rho<a<1\); let \(\mathcal D\) be the actual
menu of products of \(j\) distinct primes from \(\mathcal I\).
For \(D_\mathcal I(h)\ge D_0\) there are at least
\(\binom{D_0}{j}\) true choices \(d\in\mathcal D\) dividing
that same nonzero \(h\).

For \(d\mid h\), partition the actual pairs of difference
\(h\) by the residue of their endpoints modulo \(d\) (both
endpoints are in one class). If \(r_{d,c}(H,h)\) is their
count in class \(c\), then
\[
      r(H,h)^2\le d\sum_{c\bmod d}r_{d,c}(H,h)^2 .           \tag{1}
\]
This gives a true additional record: all four roots in
the squared count occupy the same actual class modulo \(d\).
The factor \(d\) in (1) is paid; there is no assertion that
the true original word already had this second record.
The old \(d\) and the missing \(q\) are coprime, but (1)
does not replace or average away the original \(q\).
Any prior positive restriction, including on multiplicities,
GCDs, or the [ordered short-edge shape](polylog-friable-energy-marked-radius-and-radical-frontier.md),
can be dropped **only for enlargement** into this upper bound.

Write the exact residue projector on functions on the circle as
\[
 \Pi_{d,c}G(\theta)=\frac1d\sum_{i\bmod d}
                         e(-ci/d)G(\theta+i/d),
 \qquad
 Z_{d,q}(G)=\int_{\mathbb T}\sum_{c\bmod d}
                (P_q|\Pi_{d,c}G|^2)^2\,d\theta .
\]
For the actual unmasked \(F_H\), \(\Pi_{d,c}F_H\) is just the
genuine stock in class \(c\). Nonzero \(q\)-marked
differences of this stock give the relevant terms of
\(Z_{d,q}(F_H)\). A zero difference can be added positively
here, not put into the divisor extraction. Thus the strict
high-old-count source, with its original \(W(h)\), is at most
\[
 \frac1{\binom{D_0}j}\sum_{d\in\mathcal D}d
       \sum_{q\in\mathcal Q}\int_1^V Z_{d,q}(F_H)\,d\mu(H).   \tag{2}
\]
If there are fewer than \(D_0\) actual band primes the source
is zero. One may use separate predetermined dyadic prime bands
at their actual menu cost. In particular a true old radical
with log at least \(L^{.722}\) supplies a band with at least
\(L^{.721}\) such primes for large \(L\): there are \(O(\log L)\)
dyadic bands and each prime logarithm is \(O(\log L)\).

## 2. Pay the angular part with few or weakly additive shifts

Split \(F_H\) on each actual height into its pointwise low part
\(|F_H|\le H^\sigma\) and its high part. Fix \(d\) and consider
a literal cyclic \(d\)-orbit of the angle. Let \(K\) be the
number of nonzero high values on it and \(a_i\) their moduli
(zero at other sites). Define its normalized additive energy
on the actual orbit by
\[
 A_d=\frac{\sum_{i_1+i_2=i_3+i_4\bmod d}
                     a_{i_1}a_{i_2}a_{i_3}a_{i_4}}
                   {(\sum_i a_i^2)^2}
\]
with value zero on the empty high orbit. Both quantities are
invariant under reanchoring it. Retain the high part \(G\)
on **whole** orbits with \(K\le d^u,\ A_d\le d^v\), setting
it to zero elsewhere. Let \(F_{\rm bad,d}\) denote the remaining
high part. These are masks of the actual \(F\), not a
classification of individual physical words.

Let \(X_1=|G|^2\). The normalized finite DFT on the actual
orbit gives
\[
       \sum_c|\Pi_{d,c}G|^4
              \le \frac{d^v}{d}(P_d X_1)^2.                 \tag{3}
\]
Indeed its exact fourth-power expansion has prefactor
\(d^{-3}\); taking moduli gives the displayed cyclic
additive sum. Also \(A_d\le K\) always by Young's inequality
and \(\|a\|_1^2\le K\|a\|_2^2\).

For the real \(q\)-rotation average, apply the triangle
inequality in \(\ell^2\) of the coordinates \(c\) to
the vector \((|\Pi_{d,c}G|^2)_c\) in (3). In particular
\[
             Z_{d,q}(G)
             \le d^{v-1}\|P_d P_q X_1\|_2^2.
\]
On any true \(d\)-orbit the support of \(P_q X_1\) is a
union of at most \(q\) translated subsets, each of size
at most \(d^u\). This is valid even when the translates
overlap or cross into a different original mask: \(G\)
was defined on all orbits before the \(q\)-average.
Cauchy on that finite support then yields
\[
    Z_{d,q}(G)
       \le d^{v-1}\min(1,q d^{u-1})\|P_q X_1\|_2^2
       \le qd^{u+v-2}\, E_q(F).                             \tag{4}
\]
The last inequality uses pointwise \(X_1\le |F|^2\) and
positive averaging. In particular the reference norm on
the right still includes the **original** \(q\), rather
than an unmarked fourth moment. No independence of actual
residues is used.

## 3. Frozen menu budget and the precise remainder

For the low part \(F_{\rm lo}\), positivity, orbit Parseval,
and contraction give
\[
 Z_{d,q}(F_{\rm lo})\le \int |F_{\rm lo}|^4
                      \le H^{2\sigma}N(H).
\]
Choose a fixed \(t>1/3\) with \(2\sigma+t<\lambda\).
The frozen Rankin bound at \(t\) makes its height integral
\(\exp(O(L^{\frac32(1-t)}))\).
Choose \(t<\lambda/2\) close to \(\lambda/2\) and then
\(\sigma\) small enough if the diagonal regularizer is already
fixed. The \(d\)-factors, all \(d\)-menus and the actual
\(q\)-menu in (2) are submacro, specifically of logarithmic
size \(O(j\log L)+\log|\mathcal Q|\).
The total low bound, and any actual positive zero term
enlarged in (2), fit an additive \(\exp(O(L^{\kappa_d}))\)
for a fixed \(\kappa_d<1\) strictly above the corresponding
Rankin costs and \(\rho\).

Use the triangle inequality in the mixed norm
\(Z_{d,q}(G)^{1/4}\) to separate \(F_{\rm lo},G,F_{\rm bad,d}\)
**before** applying the estimates. This is a genuine norm
bound on the linear residue projections, not positivity
of separately truncated Fourier coefficients. Squaring
the orbit \(L^2\) averages and summing \(c\) is the
outer \(L^4\) norm, so this splitting costs only a constant.

In (2), the factor \(d\) and (4) leave \(q d^{u+v-1}\).
For \(\log q_{\max}=o(j\log L)\), the full actual
\(\binom{\#\mathcal I}{j}\) menu divided by
\(\binom{D_0}j\) gives together with this factor an exponent
\[
                        (b(u+v)-a+o(1))\,j\log L .
\]
Here \(d\in[P^j,(2P)^j]\) and \(\#\mathcal I\ll P\).
For example \(a=.721,\rho=.69\) and \(u=v=.23\)
give a fixed margin of .031 before the \(o(1)\).
The larger occupancy \(u=.42\) with \(v=.05\) also pays,
with margin .016, when its actual cyclic additive
energy meets the stated bound. A missing \(q\) menu with
\(\log q_{\max}=O(L^{.515}\log L)\) satisfies the needed
subordinate scale.

The resulting upper consists of the paid
\({\cal E}^+\exp(-cL^{.69}\log L)\), the additive low
term, and the explicit remaining actual receiver
\[
 \frac1{\binom{D_0}j}\sum_{d\in\mathcal D}d
       \sum_{q\in\mathcal Q}\int_1^V
                    Z_{d,q}(F_{\rm bad,d})\,d\mu(H).
\]
The last mask can have either too many genuine high points
in its **composite** orbit or too much cyclic additive
energy on that orbit. Pointwise conditions along individual
prime rotations do not imply it is absent. It remains
to control its mass at the same actual marked normalization.
