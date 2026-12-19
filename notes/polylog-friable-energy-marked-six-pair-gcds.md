# Six true pair gcds in the original marked energy

19 December 2026 UTC. **A positive pruning of the strictly
marked receiver, not an estimate of its remaining cross-residue
part or a proof of S01.** Both crossed pairings retain the same
real missing modulus and the same old inventory. In particular,
the crossed estimates do not replace the marked energy by
unmarked energy times a label count.

Use the frozen scale \(V\), \(L=\log V\),
\(y\ll L^{3/2}\), and actual squarefree stock \(A_B(H)\)
through height \(H\le V\). All primes in \(B\) are units at
every \(q\) in the actual, fixed menu \(\mathcal Q\).
Let \(E_q(H)\) count the ordered words
\[
                (x,x+h,z,z+h)\in A_B(H)^4,\qquad q\mid h.
\]
This includes both paired diagonals. Write \(k=x-z\) and
\(S=x+z+h\). Strict words have \(hk\ne0\); \(S>0\) always.
Put
\[
    \mathcal E_q=\int_1^V E_q(H) H^{-\lambda}\frac{dH}{H},
       \qquad \mathcal E^+=\sum_{q\in\mathcal Q}\mathcal E_q,
                 \qquad 2/3<\lambda<3/4.
\]
All truncations below may be applied to any positive
subcollection of these words by enlargement.

## 1. Change the pair, not the mark

For one actual \(q,H\), define the genuine indexed profiles
\[
 T^{\pm}_{q,H}(t,c)=
     \#\{(u,v)\in A_B(H)^2:u\pm v=t,\ u\equiv c\bmod q\}.
\]
The two ordered representations of a word in the difference
profile are \((x,z),(x+h,z+h)\) at \(t=k\). In the sum profile
they are \((x,z+h),(x+h,z)\) at \(t=S\). In both cases
their first endpoints have the same class precisely when
\(q\mid h\). The reverse maps are unique, and give
\[
           \sum_{t,c} T^{-}_{q,H}(t,c)^2
              =\sum_{t,c} T^{+}_{q,H}(t,c)^2=E_q(H).
                                                               \tag{1}
\]
There is no interchange of the \(q\)-sum with a square.
Interchanging the two representations makes either pair
the designated one. This handles all four crossed pairs.
For the negative profile omit \(t=0\) on the original
strict count: it is the other paired diagonal \(x=z\).
The original \(h=0\) diagonal is excluded in the strict
source, but the full norms on the right of (1) can be used
for upper bounds. For the positive profile \(t>0\) even
when a representation has a repeated root.

## 2. Real divisor weights in either crossed address

The [mixed singleton shadow](polylog-friable-energy-shadow-private-and-preset-windows.md)
also prunes crossed gcds, but its two label coefficients
differ and its comparison is to the unmarked old norm.
Here the common genuine gap gives exactly (1) at the
same marked norm, hence no auxiliary label budget.

If the chosen crossed pair has actual gcd \(s\), then
\(s\mid |t|\), with \(t\ne0\) as above. Dividing just this
pair by \(s\) injects its profile into
\[
                  T^\pm_{q,H/s}(t/s,s^{-1}c).
\]
Here \(s^{-1}c\) is the actual invertible change of
class modulo \(q\), and a stock at height below \(1\)
is empty. A depleted palette after true division
can be positively enlarged to \(B\). The second pair
remains at \(H\) in \((t,c)\).

For \(\delta=1/\log L\) take the literal
[balanced weight](polylog-friable-energy-prime-balanced-coprime-envelope.md)
\(w(p)=\max\{L^{-1/2}p^{(1-\lambda)/2},p^{-3\lambda/4}\}\),
extended multiplicatively. Let
\(\kappa=(5-3\lambda)/4\). The proved Euler budgets
\[
 A_0=\sup_{1\le |t|\le2V}\sum_{\substack{s\mid |t|\\s\text{ old}}}w(s),
 \qquad B_\delta=\sum_{s\text{ old}}\frac{s^{\delta-\lambda}}{w(s)}
\]
each have logarithm \(O(L^\kappa/\log L)\). The replacement
of \(V\) by \(2V\) inside the literal divisor maximum
does not change the bound \(\omega(|t|)\ll L/\log L\).
Only old smooth \(s\)'s occur.

At each actual \((t,c,H,q)\), Cauchy in the literal
divisors \(s\mid |t|\) gives
\[
 \left(\sum_{\substack{s\mid|t|\\s\ge G,\ s\text{ old}}}
                      T^\pm_{q,H/s}(t/s,s^{-1}c)\right)^2
 \le A_0\sum_{\substack{s\mid|t|\\s\ge G,\ s\text{ old}}}
               \frac{T^\pm_{q,H/s}(t/s,s^{-1}c)^2}{w(s)}.
\]
The count for the designated pair is at most the
integral of its left square root times the unchanged
tall profile. A second Cauchy in \((t,c,H)\), (1), and
the **true** height changes \(H\mapsto H/s\) give the
upper
\[
 \mathcal E_q
    \left(A_0
          \sum_{\substack{s\ge G\\s\text{ old}}}
                        s^{-\lambda}/w(s)\right)^{1/2}
       \le \mathcal E_q\big(A_0 B_\delta G^{-\delta}\big)^{1/2}.
                                                               \tag{2}
\]
In the shortened square \((t,c)\mapsto(t/s,s^{-1}c)\)
is injective for fixed \(s\mid t\), and the shortened
height range ends at \(V/s\). Summing now over the same
actual \(q\)'s proves (2) with \(\mathcal E^+\), with
no extra modulus count. For \(\lambda=.748\) one has
\(\kappa=.689\), so \(G=\exp(L^{.69})\) leaves
\(\exp(-cL^{.69}/\log L)\) relative to that norm.

The finer
[radical-dependent bound](polylog-friable-energy-marked-radius-and-radical-frontier.md#2-pay-a-true-large-receiving-gcd-against-its-actual-radical)
also transfers to a crossed pair. Here use
\(\ell(t)=\log\operatorname{rad}_B(|t|)\) of its actual
\(t=k\) or \(t=S\), **not** that of the original \(h\).
On a prescribed dyad \(Z\le\ell(t)<2Z\) use the
multiplicative \(v_Z(p)=\max\{Z^{-1/2}p^{(1-\lambda)/2},
p^{-3\lambda/4}\}\).
The divisor and reciprocal height Euler bounds in that
note apply unchanged: they depend only on the actual
radical of the nonzero \(t\), and then the integral
uses (1) at the actual shortened height. The dyad is
dropped in the shortened positive upper, not inherited
by \(t/s\). As before a nonempty dyad satisfies
\(2Z\ge \log s\), since \(s\) is squarefree.
For each fixed \(0<\nu<1\) this pays
\[
 \log s\ge
    \max\!\left\{L^\nu,C_1\sqrt{\ell(t)}\,L^{3(1-\lambda)/4}\right\}
\]
by \(\mathcal E^+\exp(-c_\nu L^\nu/\log L)\) if the
fixed \(C_1\) is large enough. The \(O(\log L)\) actual
dyads are absorbed. For instance \(\lambda=.748\),
\(\ell(t)\le L^{.72}\) allows \(\log s\ge L^{.55}\)
in that particular crossed sector.

## 3. Consequence for the genuine high-support branch

The two original difference-pair gcds have the same
uniform \(.69\) cutoff by the preceding radical bound
at \(t=h\). Thus in the strict marked source at
\(\lambda=.748\) all six true pair gcds can be taken
less than \(\exp(L^{.69})\), outside one relative error
\(O(\exp(-cL^{.69}/\log L))\mathcal E^+\).
The cutoff does not require the two representations to
share a residue on the old modulus used in a later record.

One can also pay a specified slot below \(H/U\), at
cost \(U^{-\lambda/4}\mathcal E^+\) for any fixed \(U\ge1\)
at the frozen scale. Indeed write the actual four-factor
marked count as the inner product of
\(P_q(F_1\overline{F_2})\) and \(P_q(F_3\overline{F_4})\),
where \(P_q\) is normalized \(q\)-rotation averaging,
each \(F_i\) is the root sum at its true cutoff, and
only the designated slot is shortened. Cauchy on
each \(q\)-orbit gives
\(|P_q(F_i\overline F_j)|^2\le P_q|F_i|^2\,P_q|F_j|^2\).
Cauchy on the circle then bounds the four-factor count
by \(\prod_i E_q(H_i)^{1/4}\). Apply Hölder in the
true height measure and substitute \(H/U\) in the
shortened norm before summing \(q\).
Taking \(U=\exp(L^{.69})\), each retained root \(n\)
has a real private radical
\[
      \prod_{\substack{p\mid n\\p\text{ divides none of the other roots}}}p
                          \ \ge\ H\exp(-4L^{.69}),
\]
Its nonprivate factor for
squarefree \(n\) divides the product of the three
actual pair gcds containing that slot. The four private
radicals are pairwise coprime, and each is a unit at
the actual \(h,k,S\): a prime in that radical dividing
one of these three nonzero addresses would also divide
the corresponding second root. These are real support
constraints, not a comparison with independent primes.

This pruning takes place **before** any extraction of
an old \(d\)-label. It does not move a sum over old
\(d\)'s inside (2), or assert that the same unit
height change works at a modulus involving \(d\).
No upper bound on the remaining marked four-root
mass, with or without a common old residue, follows
from the six-pair trim alone.
