# Positive split elliptic contacts of the true Vieta angular classes

**Unrestricted \(E_8\) remains OPEN.** This gives a positive
same-physical-octet consequence of the
[angular blind receiver](https://github.com/Su-long-ai/math/blob/d476d735ddf16af7f344db0adfefc04e42eba911/notes/support-vieta-angular-class-receiver.md).
It forces large products of actual split primes at which the early
source angular class and the *unread moving target angular class*
are equal locally. In fact their associated elliptic points have a
prescribed multiplication contact modulo a suitable place. These
products are interior to the angular sextics; they are not a new
free choice of the old direction prime or a global class identity.

## 1. Original positive source and honest early input

On the stock of the
[original own directional supplier](https://github.com/Su-long-ai/math/blob/1bb94e02703da38c7d52b04c465ab8937f04a086/notes/support-original-inert-directional-cross-primes.md),
write each physical octet as two crossed arms with the same **full**
exact nonzero lag \(h\). The chosen target arm has its own genuine mark
(the above supplier applied to that arm). Retain its exact angular
number \(m_2\) and class \([m_2^2+3]_3\) of the literal homogeneous
companion. Given the entire actual first four-root source, \(h\)
is known. For each fixed \(m_2\), the target arm then has only
\(L=M^{o(1)}\) possibilities, including individual own-mark prime
attachments; the blind receiver's gate is an existence gate.
All following bounds are for these underlying original octets;
if the old own prime is kept, its bounded attachment changes only
\(L\).

On the first arm, exact \(H=0\) at any nonzero \(h\) has \(L\)
solutions by the original binary divisor identity, so globally
costs \(Ln^4\). If necessary swap the physical order within one
binary endpoint to make its determinant \(c\) nonzero. Both orders
cannot have determinant zero: the endpoint is not proportional
to its swap with positive sum and distinct raw roots. This
is a bounded-multiplicity change of representation of the same
unweighted octet, does not alter \(h\) or a mark on the other arm,
and uses only the first four roots. The resulting first angular
\(m_1\) is now an early rational number. Set
\[
 k_0=\mathbb Q(\sqrt{-3}),\quad a=m_1^2+3,\quad
 E_a:\ Y^2=X^3-3a^2,\quad P_1=(a,a m_1),\quad T=(0,a\sqrt{-3}).
\]
Here \(T\) has exact order three. The exceptional \(P_1\) torsion
occurs for only finitely many rational \(m_1\): after twisting
to the fixed curve \(Y^2=X^3-3\), the point
\((\sqrt[3]a,m_1)\) has degree at most three, and fixed-curve
bounded-degree torsion is finite by Northcott.
For a fixed such \(m_1\) and exact \(h\), the first arm costs \(Ln\)
by the unmarked version of the blind receiver in §2 of the
linked note (the extra \(n\) is only for its explicit degeneracies).
Summing against the genuine target rosters (whose total under
the old bounded attachment is at most \(Ln^4\)) gives \(Ln^5\).
Thus the original \(n^{5+\delta}/L\) positive stock can use the
nontorsion early point. All statements below allow the original
general fixed cubic lag, not an asserted false homogeneous
eight-root equality.

## 2. Actual source-dependent irreducible quadratic pairs

For a fixed positive integer \(j\), use
\[
 r_j=Y([j]P_1+T)/a,\qquad z_j=X([j]P_1+T)/a,\qquad
 r_j^2+3=a z_j^3.
\]
These are actual early algebraic numbers in the fixed \(k_0\),
with all heights polynomial in \(M\) for any fixed finite
set of \(j\)'s. The conjugate corresponds to \([j]P_1-T\).
The nonrational \(r_j\) and their conjugates are all distinct.
Indeed equal ordinates on \(E_a\) imply equality after a CM
rotation of the abscissa. A coincidence would then force
\((j-\omega^i l)P_1\) to be torsion, with \(\omega\) a cube
root of unity. A nonzero CM endomorphism has finite kernel,
so nontorsion excludes this unless \(i=0,j=l\); then the two
signs of the order-three \(T\) still differ. This also rules
out any exceptional zero abscissa. Thus each \(r_j\) genuinely
generates \(k_0\). In the experiment one may check the simple
exact translation formulas: if \(s=\sqrt{-3}\) and \(v=Y(U)/a\)
for a rational nonzero-abscissa point \(U\) on \(E_a\), then
\[
 Y(U+T)/a=s(v-3s)/(v+s),\qquad
 (Y(U+T)/a)^2+3=(v^2+3)(-2s/(v+s))^3.
\]
Both identities are obtained from the ordinary chord formulas.

Choose any fixed number of disjoint groups of three **positive**
integer indices. For each group use the monic rational sextic with
roots \(r_j,\bar r_j\), and write its cleared degree-six homogeneous
form at coprime integer \(m_2=A/B\) as
\[
 F_h(A,B)=\prod_{j\ {\rm in\ group}}
                 (D A-D r_j B)(D A-D\bar r_j B)
 \ \in \mathbb Z ,
\]
where \(D\) is a fixed early clearing integer for integral \(D r_j\).
Write \(F_h\) here solely for the homogeneous polynomial, not the
cubic lag. The roots are nonrational, so the actual evaluation is
never zero. Exclude primes dividing \(6D\) and all pertinent early
nonzero norms of denominators, coefficients \(a,z_j\), and pairwise
root differences, across all groups. Their product has polynomial
height for fixed group count. In particular the good supports
of different groups are pairwise disjoint.

For a good prime \(p\) actually dividing \(F_h(A,B)\), necessarily
\(p\nmid B\); otherwise each linear factor is a unit. Then the
rational \(m_2\bmod p\) is a root of one of the quadratic factors.
Such a good prime must **split** in \(k_0\): at an inert prime the
two distinct reduced conjugate roots are exchanged by Frobenius
and neither belongs to \(\mathbb F_p\). Thus it is a genuinely
split prime with \(p\equiv1\pmod3\), not an inert place where the
cubic statement would be vacuous. For the realized branch at
a suitable place,
\[
       m_2\equiv r_j\ \text{or}\ \bar r_j,\qquad
       (m_2^2+3)/a\equiv z_j^3\ \text{or}\ \bar z_j^3
                              \pmod p .
\]
The latter is a nonzero unit, so **every cubic character** of
the actually realized relative angular quotient is one there.
The two individual source/target characters need not be principal.

More strongly put
\(\gamma^3=(m_2^2+3)/a\) and
\(P_2^\sharp=(a\gamma,a m_2)\) on \(E_a\), defined over the
true relative cubic Kummer field over \(k_0\).
It is the usual cubic-twist image of the actual target point.
At the split prime one can take the place with
\(\gamma\equiv z_j\) (or its conjugate), so the **actual**
point \(P_2^\sharp\) reduces to the fixed early real multiple
\([j]P_1\) translated by \(T\) (or \(-T\)). These are
genuine same-prime CM-point contacts, not independent modular
approximations. The place and branch are not claimed early
known.

## 3. Positive size and weights

For a fixed source and one group, prescribing the rational **cubic
class** of the integer \(F_h(A,B)\) gives \(L\) possible true
rational \(m_2\)'s. Work in the fixed Eisenstein field \(k_0\).
Outside its primes over the realized cube-free representative
and the early excluded norms, at most one of the six integral
linear factors vanishes. The factor must have valuation divisible
by three, because the whole evaluation does. Therefore the
possible cubic classes of each individual linear factor have
only \(L\) choices: the ring of integers is principal, its units
are finite, and a polynomial-height integer has
\(O(\log M/\log\log M)\) distinct prime divisors. This uses
only the fixed field, not a uniform assertion for unbounded
class groups.

Keep any three distinct roots \(s_1,s_2,s_3\). Prescribing the
three individual classes prescribes a product class for
\((v-s_1)(v-s_2)(v-s_3)\) at \(v=m_2\), since the
homogeneous denominator to the third power is a cube.
A representative of polynomial height can be taken from one
actual witness; otherwise the class is absent. The curve of
this product class is birational by a fractional linear change
of \(v\) to \(y^3=N t(t-1)\) over \(k_0\) (\(N\ne0\)).
Setting \(X=4Ny,\ Y=4N^2(2t-1)\) gives
\(Y^2=X^3+16 N^4\) and a genuine \(k_0\)-rational point of order
three at \((0,4N^2)\). All heights stay polynomial, and
[Dujella Theorem 1.1](https://arxiv.org/pdf/2312.03655#page=2)
over the fixed \(k_0\) gives \(M^{o(1)}\) possible actual
\(m_2\)'s, including the bounded birational exceptions.
The original fixed-\((h,m_2)\) blind receiver then recovers the
entire target at subpower cost, not just a field point.

Let the good radical of a group be the product of the good
primes in \(F_h(A,B)\) whose valuations are not divisible by three.
For radical \(\le Y\) there are at most \(Y\) integers to consider;
their class exponents and the exponents at the fixed bad
primes have only \(L\) allocations. Thus that branch for one
fixed early source has at most \(LY\) raw targets. Summing
over at most \(n^4\) first arms gives \(Ln^4Y\), on the true
original unweighted stock. No number of target labels was
discarded at no price. In particular in a fixed-power excess
\(E_8\ge n^{5+\delta}\) with polynomial height, setting
\(Y=n^{1+\delta-\epsilon}\) (with fixed \(0<\epsilon<\delta\))
keeps \(T/L\) original underlying octets with **every** group
conductor larger than \(Y\). The products over the fixed
number of groups are coprime, hence can jointly exceed any
fixed polynomial in \(M\) by taking enough groups. Every prime
is a real integer factor of its corresponding original sextic
evaluation and satisfies §2 simultaneously on that octet.
The bounded exact-equality branch \([\mathcal C_1]=[\mathcal C_2]\)
costs \(Ln^4\) by the same angular receiver, so the local
contacts can be retained with a true global nontrivial
relative class.

The product is **not** a menu of prime names, and the comparison
only occurs on the branch per prime identified by the
actual sextic factor. The conclusions do not make the original
\(m_2\) equal to a known early value globally, and do not furnish
a signed excess above the incidence baseline. This is a positive
target-dependent splitting and contact law on the same
hypothesized original excess, instead of splitting solely in
early fields independent of the target.

[Exact regression](https://github.com/Su-long-ai/math/blob/b80bafed63b929987c5da06ad980a03306da4cb0/experiments/check_support_vieta_angular_split_contacts.js)
uses four actual private octets (one nonpure), each with its
actual full scalar equality and genuine own directional prime.
It finds eight good split contacts on those same octets, seven
with common nonprincipal individual cubic residue class; the
1,301 good inert tests give no false contact.
