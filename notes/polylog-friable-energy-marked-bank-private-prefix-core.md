# Marked prime-bank tails and a stable private-prefix core

19 December 2026 UTC. **A relative trim and a necessary
structure of the residual, not a bound on that core or on
S01.** All profiles use the same missing modulus \(q\) and
the same physical stock and heights, before extraction of
an old \(d\)-label.

Use the assumptions and \(E_q(H),\mathcal E^+\) of the
[six-pair marked trim](polylog-friable-energy-marked-six-pair-gcds.md).
In particular \(B\) is a genuine squarefree old palette,
\(p\le y\ll L^{3/2}\), \(H\le V\), \(L=\log V\),
\(2/3<\lambda<3/4\), and the actual menu \(\mathcal Q\) is
fixed during the height integral. Every old prime is a
unit at each of its moduli. We use \(\mathcal D(H)=N(H)^2\)
for the physical zero-difference term. The proofs apply to
any positive subcollection of marked words.

## 1. A fixed marked profile and its own label count

Preset a bank \(I\subseteq B\) of old primes between
\(L^{b_1}\) and \(C L^{b_2}\), with \(b_1>0\).
Let \(U=\exp(L^\tau)\), \(0<\tau<1\). On a root whose
true bank part is at least \(U\), choose a deterministic
greedy factor \(D\) in \([U,yU]\) from that very bank.
There are \(K\) possible actual labels. Let \(B_0\)
bound their divisor multiplicity on every literal
\(0<|h|\le V\). For fixed \(\alpha,\eta>0\) the
bounds in the [unmarked bank-tail lemma](polylog-friable-energy-stretched-prime-bank-tails.md)
give
\[
 \begin{split}
 K&\le U^\alpha\exp\!\big(O(L^{b_2(1-\alpha)}+\log L)\big)
                           \qquad (0<\alpha<1),\\
 B_0&\le U^\eta\exp\!\big(O(L^{1-b_1\eta}/\log L+\log L)\big).
 \end{split}                                                   \tag{1}
\]
In the first line the genuine smooth menu gives a
positive Euler product; in the second only the actual
bank primes dividing the nonzero \(h\) enter, at most
\(L/(b_1\log L)\). No bound on a zero divisor menu
is used.

Fix actual \(q,H\), use either exact crossed profile
\(T^\pm_{q,H}(t,c)\) of the six-pair trim, and orient
the chosen slot to be the first root of the first
representation. The square sum of the tall profile
is exactly \(E_q(H)\). Let \(T_D(t,c)\) be the profile
with its first root divisible by \(D\), still in the
actual stock. Dropping an earlier deterministic choice
of \(D\) positively, this is an upper for the assigned
label profile. Both crossed orientations have the
same positive self-transpose:
\[
 \sum_{t,c} T_D(t,c)^2
     = N_D(H)N(H)+
       \sum_{\substack{h\ne0\\q\mid h}}
                       r_{A_D(H)}(h)r_{A_B(H)}(h).            \tag{2}
\]
In fact equal addresses force differences of the
two first roots and of the two second roots to be
equal or opposite, as appropriate; the same first
class is precisely \(q\mid h\). The term \(h=0\)
is the genuine identical representation. This
works also in the sum orientation and does not
require that the two roots of one representation
are distinct.

In the nonzero part of (2), \(D\mid h\), and after
true division on the marked side \(h=Dv\), \(q\mid h\)
is exactly \(q\mid v\). Apply Cauchy over the actual
\((D,v\ne0)\); the short square sum is at most
\(K E_q(H/U)\), the tall square sum at most
\(B_0 E_q(H)\). Thus the sum of (2) over labels
is bounded by
\[
  K N(H)^2+
          (K B_0)^{1/2}\big(E_q(H/U)E_q(H)\big)^{1/2}.       \tag{3}
\]
Here the stock below height \(1\) is empty.
In particular a pointwise marked envelope is not
inferred from an unmarked one.

For any selection of actual cells \((t,c)\), suppose
the designated representations assigned in each
selected cell use at most \(J\) distinct labels.
The allowed menu can differ by cell and need not be
chosen independently of the stock. The count is bounded
positively by \(\sum T(t,c)\sum_{D\text{ allowed}} T_D(t,c)\).
Cauchy, first in its local label list and then in
the actual cells, yields the upper
\[
   J^{1/2} K^{1/4} B_0^{1/4} E_q(H)^{3/4} E_q(H/U)^{1/4}
       +(J K)^{1/2} E_q(H)^{1/2}N(H).                         \tag{4}
\]
Crucially the \(J\)-condition concerns a single actual
cell's positive source, not an individually fitted
one-label list for each hidden second representation.
All restrictions can be dropped in (3) once this
local Cauchy has been taken.

If \(J\le U^j\) and
\[
       2j+\alpha+\eta<\lambda,\qquad
           \max\{b_2(1-\alpha),1-b_1\eta\}<\tau,              \tag{5}
\]
the first term of (4) integrates and sums over the
same actual menu to
\(\mathcal E^+\exp(-c L^\tau)\).
Indeed after fixed-\(q\) Hölder in the real height
the shortened factor costs \(U^{-\lambda/4}\).
There is no extra factor \(\#\mathcal Q\) on this
nonzero term. For the second term retain the real
diagonal and use Cauchy in \(H,q\): its bound is
\(\sqrt{J K\,\mathcal E^+\,|\mathcal Q|
             \int_1^V N(H)^2H^{-\lambda}dH/H}\).
If
\[
  \max\{\tau,\tfrac32(1-\lambda/2)\}<\kappa_d<1,
                      \qquad \log|\mathcal Q|=o(L^{\kappa_d}),
\]
the frozen Rankin bound and a weighted \(2ab\)
inequality absorb this in an additional
\(\mathcal E^+\exp(-c L^\tau)+\exp(O(L^{\kappa_d}))\).
The frozen missing menus of the marked application have
the required size. All constants use strict parameter
slack. The same proof with \(J=K\) and the Euler
error in (1) recovers the unmarked bank-tail condition
\(3\alpha+\eta<\lambda\), now in the **same marked norm**.

For instance take \(\lambda=.748\), \(b_1=.60\),
\(b_2=1.32\), \(\alpha=.247,\eta=.004\), and
\(\tau=.999\). The cost exponent .745 is below
\(\lambda\) and the maximum Euler exponent is .9976.
The part of a squarefree root on primes below \(L^{.60}\)
has log \(O(L^{.60})\) by the elementary prime upper
bound. Hence, after a relative trim in this original
marked receiver, all four roots have their parts on
\(p\le L^{1.32}\) of log at most \(L^{.999}+O(L^{.60})\).
This does not remove large parts of a full top bank.

## 2. Top-bank stability in both real crossed profiles

Assume \(\lambda=.748\) and apply the six-pair trim and
the preceding low-bank trim. A height below
\(\exp(2L^{.999})\) can be folded into the additive
term with any fixed \(\kappa_d>.999\):
\(E_q(H)\le N(H)^3\) by recovering the fourth physical
root, and fixed Rankin at \(\sigma=.34\) gives
\(\log N(H)\le .34\log H+O(L^{.99})\).
At every retained higher height and word, each root is
at least \(H\exp(-L^{.69})\), so its true top part on
\(p>L^{1.32}\) is certainly at least
\(U=\exp(L^{.998})\).

Use this top bank and the same deterministic root-only
label, with
\[
 \tau=.998,\quad b_1=1.32,\ b_2=1.5,\quad
 \alpha=.337,\ \eta=.01,\quad J=\lfloor U^{.198}\rfloor .
\]
The possible constant \(C\) on the top prime cutoff is
harmless in (1). The Euler exponents are .9945 and
.9868, strictly below .998. In (5) the budget is
\(.396+.337+.01=.743<.748\).

Here is a simultaneous core construction. At each actual
\(q,H\) take any positive subcollection of the strict
trimmed words. A descriptor is one of the two true
crossed orientations and the chosen slot (eight choices
in total). In any descriptor use its actual \((t,c)\)
profile; any slot can be the designated first root
after interchanging the two representations or
reversing both pairs, with the corresponding literal
change of \(t,c\). This keeps exactly the original \(q\).
Repeatedly choose any descriptor-cell that has surviving
words but at most \(J\) distinct labels among those
words, and delete **all** words in that cell. A deterministic
order makes the construction measurable in the real height.

A cell of a fixed descriptor is charged at most once.
For that descriptor, pool all its charged cells, with
their particular label lists at the time of attack.
The words removed there are bounded by the positive
count preceding (4); each cell has at most \(J\)
labels in this pooled estimate. There is no repetition
of an attacked cell, and no requirement that its original
tall profile had just those labels. Thus the sum of
all deletions, even with interleaved choices of
descriptors, costs only a fixed multiple of the bound
in (4). No loss from the depth of peeling occurs.

Every realized cell of the surviving core now has
more than \(J\) actually used labels **from that same
core**, in each descriptor. For each distinct label
choose one actual surviving witness word. Its label
\(D\) divides the designated squarefree root; removing
all shared primes strips a divisor of the product
of its three actual pair gcds, less than
\(\exp(3L^{.69})\). The remaining factor is private
in that witness and is at least
\(U\exp(-3L^{.69})\). Each possible remaining factor
has at most \(\exp(3L^{.69})\) original label preimages,
since the stripped integer determines the original
label together with this factor. Consequently each
realized cell has
\[
              \exp\big((.198-o(1))L^{.998}\big)
\]
distinct actual private prefix factors in that
descriptor, with witnesses in the same surviving
collection. These are private relative to their own
words, not claims about common prime support between
distinct words.

This peels a genuinely low-occupancy top-bank sector
and transfers the low-bank trims without losing the
fixed actual \(q\). It does not show that the dense
remaining core has small weight, that its two address
profiles are independent, or that the source lies in
a small menu of physical gap pairs.
