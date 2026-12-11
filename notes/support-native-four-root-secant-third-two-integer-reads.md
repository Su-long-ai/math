# Absolute fifth-scale bound for four-root secants with two actual third-point coordinates

This is an upper bound on actual pairs of four-root records at
the same cubic value. One does not need a short supplied list
of the Vieta parameter: the two physical readings pay **all**
its values simultaneously. The result does not supply any
third-point reading on an arbitrary excess population.

Fix a cubic $f$ with integer coefficients of bounded
polynomial height, and true role sets $A_i$ with
$|A_i|\le n$ and polynomial-height integer members.
The native case is $F(P)=f(P_1)+f(P_2)-f(P_3)-f(P_4)$
and $F(P)=F(Q)=c$, over **all** exact $c$. A fixed affine
integer depression, $X=3a x+b$ for a cubic with leading
coefficients $a,b$, and the independent fixed sign of each
role reduce the count to $f(x)=x^3+\kappa x$ and
$F(P)=\sum f(P_i)$. These changes preserve affine parameters
and sizes of all role sets; the polynomial-height bound
only changes by a fixed power. Write $L=M^{o(1)}$ for
divisor and logarithmic factors throughout.

## Claim

Suppose there is a **distinct finite third point**
$R=P+\lambda(Q-P)$, $\lambda\ne0,1$, on the same actual
level, with two prescribed varying coordinates of $R$
in fixed true integer sets $B_1,B_2$ of size at most
$H\le n$. The other two coordinates of $R$ need not
belong to the alphabet or be integers. The number of
ordered triples $(P,Q,R)$ with these two reads is
\[
                             \ll L n^4 H.
\]
More generally, for unequal nonempty boxes of cardinalities
$H_1,H_2$ with $H_1H_2\le n^2$, put $H=(H_1H_2)^{1/2}$;
the same bound holds. For a shared arbitrary finite planar set
$V$ of $J\le n^2$ specified projected readings, the ordered
**pair** bound is $Ln^4\sqrt J$: use $H=\sqrt J$ in §2 and
charge $N=0$ pairs once, not once per witness. No such
arbitrary-set triple bound on $N=0$ is needed.

The same bounds the ordered physical pairs having such
a witness, and holds for weights of absolute value at
most one. All actual $c$ are summed, not individually
charged. A real native prime dividing the nonzero
integer $c$ supplies at most a divisor-sized number of
marks per actual pair. Any further prescribed native
conditions restrict this upper and need not be changed.
In particular full $R\in A^4$, or two given coordinates
in $A$, both cost $\ll L n^5$. Two common short integer
windows of cardinality $H$ give the smaller $\ll L n^4H$.
Coincident/tangent readings at $R=P,Q$ are not part of
the assertion. Contained lines **are** covered if a
distinct third point is actually read as above.

## 1. The four-root, five-anchor arithmetic receiver

Take the two read slots as 1 and 2, set $d_i=Q_i-P_i$,
and first suppose all four $d_i$ are nonzero. For the
cubic in the real line parameter with roots $0,1,\lambda$,
put
\[
 A=\sum_i d_i^3,\qquad B=3\sum_iP_i d_i^2,\qquad
 C=\sum_i(3P_i^2+\kappa)d_i .
\]
One has $B=-(1+\lambda)A,\ C=\lambda A$.
If the line polynomial has lower degree, three distinct
zeros force it to be identically zero; the same two
identities then hold with $A=B=C=0$. Thus no division
by $A$ is needed in this receiver. On a genuine cubic
secant, the Vieta reading itself is $\lambda=-B/A-1$.

Fix the first two real chord pairs, a candidate
$\lambda=m/b$ in lowest terms with $b>0$, and the
actual fifth anchor $P_3$. Let $A_0,B_0,C_0$ be the
contributions of slots 1,2 to $A,B,C$, and put
$N=A_0+B_0+C_0$. With $v=d_3,w=d_4$, define
\[
 E(V)=(m+b)(A_0+V^3)+b(B_0+3P_3V^2),\qquad
 D(V)=m(A_0+V^3)-b(C_0+(3P_3^2+\kappa)V).
\]
At any real completion,
\[
 E(v)=-3bP_4 w^2-(m+b)w^3,\qquad
 D(v)=b(3P_4^2+\kappa)w-mw^3 .
\]
The identity, independent of the supplied $\lambda$,
\[
 (E-D)/b=N+f(P_3+V)-f(P_3)
\]
is a monic cubic in $V$. This extends the genuine
[three-role exact-ratio receiver](https://github.com/Su-long-ai/math/blob/main/notes/adaptive-exact-secants-and-absolute-sixth-cut.md)
by two full known chord pairs rather than one.

Suppose $N\ne0$, the monic cubic is irreducible,
$P_3\ne0$ and $f'(P_3)\ne0$. Then $E,D$ are coprime:
a common factor would force that monic cubic to
divide $E$. At $m+b=0$ the latter has nonzero quadratic
term and degree at most two. Otherwise its proportionality
to the monic cubic would contradict its zero coefficient
of $V$, since $f'(P_3)\ne0$. The nonzero resultant is
an integer of polynomial height (the ratio is read
from actual integer $P_1,Q_1,R_1$ at that height).
As $w\ne0$ divides $E(v),D(v)$, it belongs to its
divisor list. For each $w$, eliminate $P_4$ using
\[
 [E(v)+(m+b)w^3]^2-3b w^3D(v)-3mb w^6
                                  +3b^2\kappa w^4=0.
\]
This polynomial in $v$ is nonconstant: it has degree
six if $m+b\ne0$, and degree four if $m+b=0$
because $P_3\ne0$. The first displayed equation recovers
$P_4$, hence all remaining actual roots. There are
only $L$ completions per fifth anchor.

For a fixed pair of the first two chords with $N\ne0$,
the exceptional choices of $P_3$ have cardinality
$L$, simultaneously for **all** $\lambda$.
Besides the fixed derivative/zero exceptions,
reducibility of the monic cubic means an integer root,
hence $f(Z)-f(P_3)=-N$ with an actual integer $Z$
(not required in any alphabet). For nonzero $N$,
a signed divisor $Z-P_3$ and then a quadratic determine
these two roots up to divisor-many choices. For each
such exceptional $P_3$, choose $Q_3$ freely; the
remaining nonzero coordinate gap $Q_4-P_4$ has
a fixed score difference. Even when that score
difference is zero, $(Q_4-P_4)\ne0$ requires
$Q_4^2+Q_4P_4+P_4^2=-\kappa$, a positive definite
Eisenstein norm with only $L$ solutions. These
exceptional anchors therefore cost $Ln$ per first
two chords and ratio, the same as the generic bound.
The bound is uniform in the signs, by the signed
affine depression at the beginning.

## 2. Planar incidence pays every actual ratio together

The tuple consisting of two chord pairs and two
specified third coordinates is exactly one ordered
collinear triple in the plane:
\[
 (P_1,P_2),(Q_1,Q_2)\in U=A_1\times A_2,\qquad
 (R_1,R_2)\in V=B_1\times B_2 .
\]
The line is neither vertical nor horizontal, the three
points are distinct, and its common $\lambda$ is
determined. Conversely each such actual planar triple
is exactly one choice of those inputs to the arithmetic
receiver. At $H=n$, the usual $n^2$-point grid
collinear-triple bound $O(n^4\log n)$ already suffices.
Here is the uniform shorter-box version as well.

Use dyadic $r\ge2$ for the number of $U$ points on the
line and write $\ell_r$ for the number of lines in
this density range. Each non-axis line has at most $n$
points, and the original
[Szemerédi–Trotter incidence theorem, Theorems 1 and 2](https://trotter.math.gatech.edu/papers/38.pdf)
gives $\ell_r\ll n^4/r^3$. The contribution of this
dyad is bounded using incidence with $V$ by
\[
 O\big(r^2(H^{4/3}\ell_r^{2/3}+H^2+\ell_r)\big)
 \ll n^{8/3}H^{4/3}+H^2r^2+n^4/r.
\]
There is also a radial estimate $O(H^2 n^2 r)$:
for a fixed real third point in $V$, distinct lines
through it have disjoint other $U$-points, so at most
$O(n^2/r)$ lines of this dyad occur, even if the
third point itself is in $U$. Split at $r=n/H$.
For smaller $r$ use the radial bound; for larger
$r$ use incidence, with both first terms also at
most $n^3H$ by $H\le n$ and $r\le n$. Summing dyads
gives $O(n^3H\log n)$ choices of the first two chords
and both physical third-coordinate readings, hence
of the two chords and ratio. Multiplying by the
uniform $Ln$ from §1 proves the claim on $N\ne0$.

## 3. Exact degeneracies and scope

If $N=0$, the two read chords cancel as a signed
binary-score pair, and so do the other two chords.
There are only $Ln^2$ choices for each such two-chord
group: over nonzero score differences use the binary
divisor representation bound, and a single zero
score difference has at most $O(n)$ possibilities
including diagonal entries. Thus there are $Ln^4$
pairs independently of third points, and each admits
at most $\min(H_1,H_2)\le H$ distinct readings from a box
since each selected coordinate varies. (For the arbitrary
planar set pair bound, no witness multiplication is needed.) This gives the same $Ln^4H$ record bound
without asserting a nonzero resultant at $N=0$.

If an unread difference $d_i=0$, use that common true
root as one free anchor $n$. With the two read chords
fixed, the remaining nonconstant chord has an exact
score difference and at most $L$ possibilities by the
binary divisor/norm argument. If both unread
differences vanish, then $N=0$, covered just above.
The two read differences themselves must be nonzero;
otherwise their projection is an axis and the
non-axis incidence estimate cannot be applied.
For native pairs whose two original quartets are
physically disjoint all four differences are already
nonzero. These arguments cover repeated score values,
different signed role sets, centered scores, and
line-contained equalities without any out-of-stock
prime or assigned residue model. They do not charge
unwitnessed generic secants via the size of a real
interval containing their unknown rational third point.


## Exact physical GitHub fixture

[The narrow regression passed](https://github.com/Su-long-ai/math/actions/runs/48874942681/job/150301035036)
on [the pinned source](https://github.com/Su-long-ai/math/blob/6d2040ed2b86752f6f9180b73a51ddc6480ca164/experiments/support-native-four-root-secant-third-two-reads.js).
For $f=x^3-52783x$, the three positive tuples
$(40,60;20,100)$, $(41,62;23,99)$, $(39,58;17,101)$
give $c=327660$ and a true old divisor $p=127$ with
eight distinct old score residues. Both $\lambda=-1$
and $\lambda=2$ are tested together with their actual
nonzero resultants. For another fixed cubic and a
true $\lambda=1/2$, the first two final coordinates are
integers while the other two have exact denominator
two. The shifted nonmonic chart is also checked.
Separate real fixtures check a contained line with
$c=133699356$, a zero subtotal at nonzero level
$c=1311576$, and 1408 ordered planar incidences,
computed both by the common ratio and directly in
the physical real plane. No asymptotic source
coverage or second old divisibility is inferred from
these finite cases.


At one fixed prescribed $\lambda$ the §1 argument instead
costs at most $Ln^5$ directly, with no third-coordinate read:
there are at most $n^4$ first two chords, and $Ln$ total
completions per those chords. This includes true tangent
$\lambda=0$ or $1$ provided the exact two coefficient
equations in §1 hold, not merely the endpoint equality.
See the [dense-window successor](support-native-dense-window-vieta-secant-power-saving.md)
for a power saving in that setting. In a further
[real strict-proper regression](https://github.com/Su-long-ai/math/actions/runs/48875131832/job/150301698957),
the twelve actual positive integral roots have old
$p=127$ dividing both $c=1305498443100$ and
$k=-1895444520$; the original paired octet passes
every strict signed-subsum exclusion.
