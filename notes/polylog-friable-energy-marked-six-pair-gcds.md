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

## 4. A smaller gcd trim in the actual sparse clock

Fix a **predetermined** \(q\) and condition its allowed prime
divisors to be absent. On the other flags the actual clock is
Bernoulli-\(\vartheta\). The master \(V,y,\lambda,D_*\) is
fixed, with the same diagonal regularizer as in the
[strict band feedback](polylog-friable-energy-strict-singleton-band-feedback.md#3-what-would-close-the-cutoff-recurrence).
At any deterministic cutoff \(U\le V\) put
\(X_{B,q}=D_*+\mathcal Q_{B,q}(U)\), where the integral
counts only the genuine strict words at \(q\mid h\).
For the full marked norm up to \(U\) the two literal
trivial families cost at most \(2\int N_B(H)^2\,d\nu(H)\),
where \(d\nu(H)=H^{-\lambda}dH/H\). In particular the
full norm is \(O(X_{B,q})\), uniformly under actual
deletions, without changing \(D_*\).

Let \(J\subset[P,2P]\) be a predetermined dyadic bank and
\(D_{\rm lit}=\log(2V)/\log P\). Remove any primes of \(q\)
from \(J\). For a specified one of the six physical pairs
of a strict marked word, let \(m_J(w)\) count its old bank
prime gcd divisors. Then
\[
 {\bf E}\,\frac{\sum_w a(w)\binom{m_J(w)}j}{X_{B,q}}
 \ll\frac{\big[C\vartheta
                \sqrt{D_{\rm lit}\sum_{p\in J}p^{-\lambda}}\big]^j}{j!}.
                                                               \tag{3}
\]
Here the expectation retains the conditioning on \(q\),
\(a(w)\) is the original finite weight up to \(U\), and
the sum uses only the actual strict marked words.

**The fixed-address quadratic comparison.** Use \(z=h\) if
the designated pair is an original difference pair, or
the real crossed \(z=(t,c)\) of §1, with \(t=k\) or \(t=S\).
In each profile let \(r\) be its true pair count and \(e\)
its legal ordered two-witness count. For a selected set
\(I\subset B\cap J\) let \(D=\prod_{p\in I}p\), let \(r_I\)
count pairs with both endpoints divisible by \(D\), and
let \(m_I\) count legal words with that designated pair.
Put \(Q_z=\int e\,d\nu\) and \(A_{z,I}=\int m_I\,d\nu\).
Omit zero \(Q_z\). If the profile removes only the
identical witness, \(m_I^2/e\le r_I^2\).
For the positive sum profile remove the additional swapped
mate giving \(k=0\): for \(r\ge3\),
\(e\ge r(r-2)\) and \(m_I\le r_I(r-1)\), so
\(m_I^2/e\le(4/3)r_I^2\); for \(r\le2\) check the
zero or two legal ordered choices directly.
This keeps the first factor below on the actual strict
words. The difference profiles exclude zero physical
address. Height Cauchy now yields
\[
                         A_{z,I}^2/Q_z\ll\int r_I^2\,d\nu .
\]
For fixed \(I\) division of both endpoints in each counted
pair is exact in the squarefree stock \(B\setminus I\).
The address becomes \(t/D\) and, in a crossed profile,
\(D^{-1}c\bmod q\), injectively for fixed \(D\). The quotient
is a \(q\)-unit change since \(q\) is absent from the old
palette. In the original profile \(q\mid h\) is likewise
equivalent to \(q\mid h/D\). Change the real height by
\(H/D\); its endpoint is \(U/D\), and nothing lies below
height 1. The enlarged shortened full marked norm is
\(O(X_{B-I,q})\le O(X_{B,q})\), with the same frozen
cutoff. Forcing the selected flags costs \(\vartheta^{|I|}\).
Thus the expected sum of the quadratic comparison over
\(z,I\), divided by the actual \(X_{B,q}\), is at most
\[
             C\frac{(\vartheta\sum_{p\in J}p^{-\lambda})^j}{j!}.
\]

**The first factor uses the same true address and law.**
Cauchy over \((B,z,I)\) also counts
\(Q_z\binom{d_{B,J}(t)}j/X_{B,q}\), with
\(d_{B,J}(t)=\#\{p\in B\cap J:p\mid t\}\).
For a fixed literal word with its support present, the
free flags of its address have conditional inclusion
probability at most \(\vartheta\) in the reciprocal
\(1/X_{B,q}\) tilt. There are at most \(D_{\rm lit}\)
such possible primes. An occupied prime dividing the
address divides both actual endpoints in at least one
of its witness pairs. For a fixed selection of \(s\)
occupied labels, condition on the remaining flags and
pay \(\vartheta^s\); prescribe their actual occupied
slots and divide from **all** those slots, deleting
only the selected primes. The cost is at most
\(C\,11^s\prod p^{-\lambda/2}\) times the same marked
deleted norm. Indeed in the original \(q\)-gap
orientation take the inner product of the two pair
products after projection \(P_q\), the average over
the true \(q\) circle shifts. Orbit Cauchy gives
\(|P_q(F_i\overline F_j)|^2\le P_q|F_i|^2P_q|F_j|^2\);
Hölder over circle and finite height uses the four
full marked norms at the true divided heights.
Every \(q\)-unit scalar dilation commutes with \(P_q\)
after permuting its shifts and preserves the circle
norm. This retains the same \(q\) even from crossed
addresses. Convolving free and occupied labels, the
first factor before the outer square root is
\[
 \ll \frac{
   [C\vartheta(D_{\rm lit}+\sum_{p\in J}p^{-\lambda/2})]^j}{j!}.
\]
For \(P\le y\) the additional sum is \(O(D_{\rm lit})\).
This proves (3).

On \(\vartheta\le2L^{-b}\), the mean parameter in (3),
multiplied by \(\log P\), is \(O(L^{(5-3\lambda)/4-b})\).
For fixed \(\nu>(5-3\lambda)/4-b\), a total
\(\log\gcd\ge L^\nu\) forces a bank with at least
\(c_0L^\nu/(\log L\,\log P)\) actual gcd primes.
Taking half that many tags in (3) pays the whole tail
by \(O(\exp(-cL^\nu/\log L))\) in the actual normalized
expectation. Sum the \(O(\log L)\) banks and the six
pairs. For \(\lambda=.748,\ b=.067\), one can take
\(\nu=.632\), since the threshold is \(.622\);
the fixed-palette trim above used \(.69\).

For the original shortened strict missing-prime
receiver use \(U=V/P_0\), and apply this result to each
actual receiving prime \(q\in[P_0,2P_0]\) separately
conditioned absent. Its expectation contributes the
literal factor \(1-\vartheta\); the \(q\) menu here
is only polylogarithmic. The original unmarked
\(X_B(V)\) dominates \(X_{B,q}(U)\), so the same
stretched payment covers this true large-gcd sector
in the clock with its original denominator. This
does not pay the small-gcd mixed receiver or
assume that a general strict word enters any
particular short-height or short-gap sector.
