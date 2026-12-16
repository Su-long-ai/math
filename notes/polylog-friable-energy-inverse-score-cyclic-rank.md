# A genuine inverse-score carrier, cyclic smooth cells, and a Type III factorial bound

2026-12-16 UTC. These are separate unconditional receivers for the
original smooth alphabet, not a proof of the energy target. Write
\(X\) for a polynomial-height dyadic scale, with the original frozen
cutoff \(y\asymp(\log X)^{3/2}\). All quantities \(X^{o(1)}\) allow
fixed constants, moment order and subpower binning losses.

## 1. The direct tiny residual

For an actual word let \(S=a+b,T=c+d,H=S-T\), and use
\[
                 \Omega=(H/(bS),\,H/(dT)).
\]
This preserves the literal equality and both entries are \(O(X^{-1})\),
so they also decode exactly from their integer-rate characters modulo one.
No primitive-root or pair-gcd restriction is needed.
For \(H\ne0\), put \(g=(S,T),u=S/g,v=T/g\). Let \(L\) be the lcm
of the absolute reduced numerators of the two axes, and
\(\delta=(|u-v|,b,d)\). Since \((u,v)=1\),
\[
 L=|u-v|/\delta,\qquad
        L/|\Omega_1|=(b/\delta)u,\quad
        L/|\Omega_2|=(d/\delta)v.
\]
Thus \(u,v\) are divisor choices of two fixed integers; they then
recover \(\delta,b,d\) exactly. For \(g\asymp G\), \(a=g u-b\)
lies in a true progression of \(O(G)\) terms, so the per-frequency
depth fibre is \(X^{o(1)}G^{1/3}\). The true number of all words
of that depth is \(X^{4/3+o(1)}G^{-1/3}\): fix the first two
roots, choose the actual divisor \(g\mid S\), choose the third root,
and use the unique progression modulo \(g\) for the fourth.
This proves the exact off-equality RMS \(X^{2/3+o(1)}\) on the
integer two-rate period, after summing dyadic depths in \(\ell^2\).
A sufficiently small fixed negative power of \(X\) can multiply
the second axis and pack both into one scalar rational carrier
without changing a fibre or creating a modulo-one alias.

For every fixed even order \(k\), the genuine typed side codes
\(z=1/(bS)>0,\ z'=-1/(dT)<0\) give an integer-rate version of
the Vandermonde receiver:
\[
                          H(z^j-z'{}^j),\quad 1\le j\le2k.
\]
A fixed code has divisor multiplicity. The full signed sum of
any \(k\) such frequencies is \(O_k(X^{-1})\), so integer-rate
orthogonality forces true rational equality in every axis.
Vandermonde forces cancellation of the signed edge coefficients
at each side code. The \(k\)-edge resonance has no degree-one vertex
because all \(H\ne0\); at most \(k\) distinct actual pair vertices
up to subpower code ambiguity give norm \(X^{o(1)}N^2\).
For packing, use successively decreasing powers of a sufficiently
large polynomial radix (depending on \(k\)); the first nonzero
coordinate dominates and the total stays below \(1/2\)
in absolute value. This is a true different-score
coding, not a signed upper on its protected equality term.

## 2. The inverse-score geometry and a crossed receiver

For a true ordered pair \((a,b)\) in \((X/2,X]\), put
\(S=a+b\), \(d_0=(a,b)\), and choose a canonical unit \(r\bmod S\)
lifting \((a/d_0)^{-1}\bmod S/d_0\), with \(0<r<S\).
Such a lift exists by CRT, including when the reduced conductor
lacks primes of \(S\). The code \(r/S\) recovers the reduced
denominator \(S\); given the genuine divisor \(d_0\mid S\) it
also determines \(a/d_0\) and its partner. Its multiplicity is
\(X^{o(1)}\). For coprime pairs the code is unique. In that case,
if \(k=a^{-1}\bmod b\) and \(\ell=(ak-1)/b\), then \(r=k+\ell\).
The fractions \(\ell/a<k/b\) are adjacent at Farey order
\(\lfloor X\rfloor\) and \(r/S\) is their mediant, with distances
\(1/(aS)\) and \(1/(bS)\) from the endpoints. The Farey intervals
are disjoint for distinct ordered pairs in this primitive sector.

Use a second actual pair \((c,d)\), score \(T=c+d\), unit code
\(r'/T\). Put \(H=S-T\). The two rational frequencies
\[
                  \Omega=(H r/S,\ H r'/T)
\]
have simultaneous physical zero exactly at the original equality.
Write \(S=g u,T=g v\) with \(g=(S,T)\), \((u,v)=1\).
If \(H\ne0\), the two reduced denominators are exactly \(u,v\),
and the two numerators are \((u-v)r,(u-v)r'\). Thus the
frequency gives \(u,v,r,r'\), with no local residue-lift ambiguity.

For \(g\asymp G\), the total number of off-equality words is at
most \(X^{4/3+o(1)}G^{-1/3}\): fix the first two roots, choose
a genuine \(g\mid S\), choose the right first root, and let its
partner lie in the unique progression modulo \(g\).
For a fixed frequency and depth \(G\), first choose \(a,d_0\).
For \(h=(u,d_0)\), write \(d_0=h e\). The root \(a/d_0\)
lies in the single progression \(r^{-1}\bmod u/h\) with
\(O(1+G/e)\) indices. Because \(d_0\mid g u\) and
\(h=(u,d_0)\), we have \(e\mid g\). Thus \(e\ll G\) on every
genuine record; sum the divisor-many \(h\mid u\) and use the
Rankin tail \(\sum_{e\text{ smooth},\,e\ll G}e^{-1/3}
=X^{o(1)}\) yields \(X^{o(1)}G^{1/3}\).
Now \(g\mid ar-d_0\), a nonzero integer of polynomial height
except for the identical-root pair (it can be paid at \(O(N^2)\)
in original energy). So there are divisor-many choices for \(g\);
after \(S,T\) are known the right code has divisor multiplicity.
The squared fibre count, summed over dyadic depths by triangle
in \(\ell^2\), is therefore \(X^{4/3+o(1)}\).

Even one rational axis costs at most \(X^{5/3+o(1)}\) for its
squared fibres: its reduced denominator fixes \(u\);
the signed numerator factors divisor-many ways as \((u-v)r\).
The same \(a,d_0,g\) argument is available, with at most
\(X^{1/3+o(1)}\) choices for the other root before its partner
is determined. Thus two **independent** ordinary-prime grids
\(P,R\) have off-equality RMS squared at most
\[
 X^{o(1)}\{X^{4/3}+X^{5/3}(1/P+1/R)+X^{8/3}/(PR)\}.
\]
For different rational tags, use the divisor-many prime
factors of the nonzero cross numerator. Omit bad denominators
for each prime, allowed with a density-one choice where those
omissions remove \(o(1)\) relative true-energy mass; do not
treat an undefined modular inverse as a read. On the full
rational carrier the physical coefficient is exactly preserved.
For \(P,R>X^{7/12+\epsilon}\), all three error exponents are
strictly below \(3/2\). The complete rational RMS itself is
\(X^{2/3+o(1)}\), without a modular alias term.

There is a direct every-fixed-even-order variant. For a moment
of order \(k\), use the \(2k\) axes
\[
       H\{(r/S)^j-(1+r'/T)^j\},\qquad 1\le j\le2k.
\]
The two code intervals are disjoint, and all codes are nonzero.
Vandermonde on the distinct true pair codes in an exact resonance
forces the net signed incident \(H\) at each vertex to vanish.
On off-equality edges \(H\ne0\), so there is no degree-one vertex
and at most \(k\) distinct pair vertices. With \(N\) genuine
smooth roots, the exact moment count is
\(O_k(N^{2k}X^{o(1)})\) including the subpower code fibres.
The axes can be packed into one rational tag by a fixed
large-base power of \(X\) depending on \(k\). Fixed-order rational
height bounds make the largest nonzero coordinate dominate.
These signed noise bounds are not an upper on the preserved
equality coefficient.

The original two-axis phase factors before equality projection:
\[
 e_p(\lambda H r/S)e_q(\mu H r'/T)
   =e_p(\lambda r)e_q(-\mu r')e_p(-\lambda T r/S)
                                         e_q(\mu S r'/T).
\]
This is a crossed operator on actual score and inverse-code
coordinates, not a same-score Gram. Its full tensor norm still
costs \(\sqrt{pq}\); no signed upper on the genuine sparse
crossed weights is assumed.

## 3. Arbitrarily shifted cyclic local cells of smooth marks

Suppose \(q_0\asymp Q\), \((A_0,q_0)=1\) and \(1\le D\ll Q\).
Uniformly in real \(\zeta\),
\[
 \#\{q\asymp Q: q\text{ is }y\text{-smooth},\
          \|A_0q/q_0-\zeta\|\le D/q_0\}
        \ll X^{o(1)}(1+D^{1/3}).
\]
For \(D\asymp Q\) this is ordinary Rankin. Otherwise select
one genuine smooth divisor \(m\) of each \(q\) with
\(C D\le m\le C yD\) for sufficiently large fixed \(C\).
The range where \(q<CyD\) is covered directly by Rankin.
For fixed \(m\), write \(q=m z\) and
\(\rho=A_0 m z-bq_0\) in the one indicated shifted interval.
The integer lattice \((z,\rho)\) has determinant \(q_0\)
and rectangle area \(O(QD/m)<q_0/2\). Its points lie on one
affine line. If that line's full progression in the box
has length \(L\), it has at most \(X^{o(1)}L^{1/3}\)
actual smooth quotients by the arbitrary progression cap.
Count \(m\)'s by size bins of \(L\), taking \(L=O(1)\)
directly from Rankin on the divisors.

The least positive lattice step on a line gives a physical
increment \(j\ll Q/L\) divisible by \(m\), and signed error
\(h=A_0 j-b_1q_0\) with \(|h|\ll D/L\). If
\(L\) exceeds a fixed constant, \(h\ne0\) since otherwise
\(q_0\mid j\). Put \(J\asymp j,G\asymp(j,b_1)\); then
\(G\ll D/L\). Reduced fractions \(b_1/j\) have denominator
of size \(J/G\), with true smooth part \(\gg D/G\),
in an interval of width \(O(D/(LQJ))\) about \(A_0/q_0\).
Choose one actual smooth prefix of those denominators of
size essentially \(\max(1,DJ/(LQG^2))\). This is available
since \(J\ll Q/L\). With fixed prefix the Farey spacing
is at least the prefix divided by the squared denominator
height, so the interval contains \(O(1)\) fractions.
Each reduced denominator now gives divisor-many choices
for the part of \(m\) dividing it, and \(X^{o(1)}G^{1/3}\)
for the remaining smooth part dividing the cancelled gcd.
Consequently there are at most \(X^{o(1)}(D/L)^{1/3}\)
possible \(m\) in the bins. Multiply by the true AP cap
inside each line and sum the logarithmic bins.

The exponent is sharp without an additional structure
condition. Take a genuine smooth \(g\asymp Q/D\), let
\(q=g u\) with genuine smooth \(u\asymp D\), and choose
\(A_0\equiv g^{-1}\bmod q_0\). Disjoint prime palettes
can keep all \(q\) coprime to a squarefree smooth \(q_0\).
A filter claiming more needs to address common-gcd clustering
or weighted centers; local density alone is not that filter.
This bound underlies Fejér sampling on the actual \(q\theta\)
at spatial resolution \(1/U\), \(D\asymp Q/U\) when
\(|\theta-A_0/q_0|\ll Q^{-2}\). It is not cancellation of
the same positive weights in the short arc.

There is also a useful high-common-gcd consequence for the exact
shifted rotation. The number of distinct genuine \(q,q'\asymp Q\)
with \(\|A_0(q-q')/q_0\|\le D/q_0\) and \((q,q')\ge C yD\)
is at most \(X^{o(1)}Q^{1/3}\). Choose the prefix \(m\asymp D\)
in the stated smooth dyadic sense from the common gcd.
For fixed \(m\), all difference vectors in the same centered
small lattice box are collinear, and their full line progression
has some length \(L(m)\). There are at most \(X^{o(1)}(Q/m)^{1/3}\)
actual first roots and at most \(X^{o(1)}L(m)^{1/3}\) actual
second roots for each first root. The same step catalog bounds
the count of \(m\)'s in an \(L\) bin by \(X^{o(1)}(D/L)^{1/3}\).
Multiply and sum. This pays the common-dilation examples
but not the actual low-sharing neighboring pairs.

The same determinant device gives a coarser general rank-two
box result independent of \(q_0\): a proper integer affine
box \(c+i a+j b\) of area \(J=M N\) and polynomial height
contains at most \(X^{o(1)}J^{4/9}\) true smooth integers.
First divide the common gcd of coefficients, which is smooth
if the cell is nonempty. For each greedy smooth prefix \(m\)
crossing \(C J\), its congruence has lattice index \(m\)
and all points in the box on one line. A line with \(L\)
possible steps contributes at most \(X^{o(1)}L^{1/3}\)
actual smooth quotients. For both-nonzero primitive step
coordinates \((e,f)\) and step content \(g\asymp G\),
there are \(O(J/(L^2G^2))\) directions. The nonzero physical
step \(a e+b f\) gives divisor-many choices for the part of
\(m\) dividing it and at most \(X^{o(1)}G^{1/3}\) choices
for the residual smooth part dividing \(g\). Together with
Rankin for all \(m\)'s the bound is
\(X^{o(1)}\min(J^{1/3},J/L^2)L^{1/3}\), maximized when
\(L\asymp J^{1/3}\). Axis-only directions cost at most
\(X^{o(1)}\max(M,N)^{1/3}\) by the same divisor argument.

## 4. Rank-two factorial control for genuine marked triples

Take actual private \(q\asymp Q=X^\nu\) on the fourth root.
Write the other three roots \(u_i v_i\), where each
\(u_i\asymp W=X^\sigma\), \(v_i\asymp V=X/W\), retaining
the original smooth cutoff. The original primitive palette
gives \(q\)-unit \(u_i,v_i\) and primitive \(\mathbf u\).
For fixed \((q,\mathbf v)\) let \(m(q,\mathbf v)\) be the
number of actual short triples satisfying
\(\mathbf u\cdot(v_1,v_2,-v_3)=0\bmod q\).
Then
\[
 \sum_{q,\mathbf v} m(q,\mathbf v)(m(q,\mathbf v)-1)
  \ll X^{o(1)}\{V^{1/3}Q^{1/3}W^2+VQ^{-1/3}W^{7/3}\}.
\]
This pays every member of every non-singleton cell, with
no rank-three exclusion or squarefree modulus required.

For two distinct primitive short triples take their nonzero
cross product \(C\) and \(\delta=(q,C_1,C_2,C_3)\le O(W^2)\).
The two true congruences imply
\(\mathbf v^\pm\times C\equiv0\bmod q\); dividing
\(\delta\), at each prime of \(q/\delta\) at least one
coordinate of \(C/\delta\) is a unit. The genuine unit guards
then make all three coordinates units. For fixed \(\mathbf u,\mathbf u'\),
\(\delta\) has divisor-many options, \(q\) has
\(X^{o(1)}(Q/\delta)^{1/3}\) choices, and fixing \(v_1\)
pins both other residues mod \(q/\delta\). The true AP cap
bounds the cofactor count by
\(X^{o(1)}V^{1/3}(1+V\delta/Q)^{2/3}\).
The constant part of the last parenthesis gives the first
term. For the second it suffices to bound the
\(\delta^{1/3}\)-weighted genuine witness pairs
by \(X^{o(1)}W^{7/3}\).

In a dyad \(\delta\asymp G\le W^{3/2}\), the \(q\)-unit
short triples are proportional mod \(\delta\).
Fix \(\mathbf u\) and \(u'_1\), use two true AP caps, and
sum the \(X^{o(1)}G^{1/3}\) possible smooth moduli.
The resulting weighted count is
\(X^{o(1)}W^{4/3}G^{2/3}(1+W/G)^{2/3}\le
 X^{o(1)}W^{7/3}\).
For \(G\ge W^{3/2}\), the primitive normal of \(C\)
has height \(R\ll W^2/G\). Project the primitive short
triples to the distinct points \((u_1/u_3,u_2/u_3)\).
There are \(X^{o(1)}W\) points, \(O(R^3)\) eligible lines,
and each line contains \(X^{o(1)}W^{2/3}\) points, since
two short coordinates determine the third. By the standard
real Szemerédi--Trotter incidence bound, summing dyadic
richness levels with split \(W^{2/3}/R\) gives total ordered
line-pair count \(X^{o(1)}(W^{4/3}R+W^{5/3})\).
Multiplying by \(G^{1/3}\) pays this as \(X^{o(1)}W^{7/3}\).

For instance \(\nu=0.82,\sigma=0.01\) gives an exponent
at most \(0.74\) for this non-singleton sector. Nothing here
forces more than one actual short triple in a cell.
The singleton coherent sector, and separately the signed
upper for the different-score carriers in §§1–2, remain open.
