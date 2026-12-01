# A true linear completion in four specified third-digit lanes

One exact source half with its actual shared binary score has
at most \(M^\eta K\) completions in four genuine prescribed
third-digit lanes, \(K=1+M/r^3\) or \(1+M/(pr^3)\).
The modular equation alone may leave about \(K^2\) choices.
The key is that its only possible dense lattice hyperplane
has *opposite terminal coefficients*, turning the true
scalar at that hyperplane into a nonzero divisor condition.
The generic problem still needs control of the number of
actual lanes, not just a generic affine surface estimate.

Use the
[same-native shared-anchor data](same-native-prime-shared-anchor-fourth-surplus.md)
and the [owner-jet refinement](same-native-anchor-jet-and-terminal-cofactor.md):
\[
 f(X)=X^3+kX,\quad D=f(x)-f(u)\ne0,quad
                  f(y)+f(d)-f(c)-f(v)=D,
\]
with genuine regular native squared contacts
\(y\equiv x,c\equiv u,v\equiv d\pmod{r^2}\),
the original own prime \(p\), and the common nonzero-sign
injective root piece. All three native derivatives are
units mod \(r>3\), and ordinary unit roots can be assumed
by the actual zero-row deletion. Take \(M\asymp n^2\),
\(r\asymp Q=n^{1/2+\beta}\) for fixed \(\beta>0\).
The result also works without the second half present.
No long pair or signed score is completed with an
unverified modular value.

## 1. The uniform specified-lane theorem

Fix \(r,x,u\) and one actual tuple of four prescribed
classes for \((y,c,v,d)\) modulo \(m=r^3\). Optionally
take \(m=pr^3\) if all four original own row labels
are also specified. Write
\[
           (y,c,v,d)_i=A_i+m z_i,\qquad |z_i|\ll K,
                           \quad K=1+M/m=o(r).
\]
The representatives \(A_i\) and all coefficients are
of polynomial height. The integer score equation, divided
by \(m\) after removing its fixed constant, yields an
affine linear congruence
\[
 c\cdot z\equiv C\pmod{r^3},\qquad
 c=(f'(A_y),-f'(A_c),-f'(A_v),f'(A_d)).
                                                               \tag{1}
\]
Indeed all terms beyond the first derivatives are multiples
of \(m\) after division. If the original fixed term is
not divisible by \(m\), there are no solutions. All
coefficients in (1) are units mod \(r\), so its lattice
\(\Lambda\) has index \(r^3\) in \(\mathbb Z^4\).
In addition, a true terminal pair necessarily has
\[
                       c_v+c_d\equiv0\pmod{r^2}.               \tag{2}
\]
This uses the actual consecutive squared native contact
between its terminal roots, not a formal modular slope.

We may omit the finitely many exceptional \(D\) for which
the projective cubic level
\[
 Y_D:\ \,\sum_{i=1}^4\epsilon_i Z_i^3
        +k T^2\sum_{i=1}^4\epsilon_i Z_i-DT^3=0
                         \subset\mathbb P^4
                                                               \tag{3}
\]
is singular over the algebraic closure (signs match
the retained four-root score). Indeed at infinity all
four coordinate derivatives cannot vanish. At \(T=1\)
a singular point has all \(Z_i\) among the at most two
roots of \(3Z_i^2+k=0\) and must also satisfy the single
\(T\)-derivative equation, which fixes \(D\). For each
such nonzero integer \(D\), true binary divisors recover
\(x,u\) in \(M^\eta\) ways, and the two actual mates
\(y,c\) in real cap \(\mu^2\) per \(r\) then determine
the nonzero terminal score; again binary divisors complete
it. The aggregate omitted original source is at most
\(M^\eta Q\mu^2\), negligible at its threshold.
For pure cubes only \(D=0\), already absent, is singular.

Take the rational affine span of the integer points of
the coset in (1) inside the physical digit box, not just
the exact-score points; call this \(W\) and its dimension
\(j\). If there are no such points there is nothing to
count. The standard lattice box estimate in the
direction space of \(W\) is
\[
 \#(\text{coset points in box})\ll K^j/\det(\Gamma),
       \qquad \Gamma=\Lambda\cap(W-W)\cap\mathbb Z^4 .          \tag{4}
\]
For this use, \(j\) independent differences of actual
coset points have length \(O(K)\), so the last successive
minimum of \(\Gamma\) is \(O(K)\). Counting in a reduced
basis bounds the number by a constant times
\(\prod_i(1+K/\lambda_i)\), and the product of the minima
is comparable to \(\det(\Gamma)\). This proves (4) also
for a shifted box or coset.

**Full rank.** At \(j=4\), (4) gives \(O(K^4/r^3)=O(K)\).
This part even bounds modular points.

**Rank at most two.** At \(j\le1\), project to an injective
single physical integer coordinate (or count one point).
At \(j=2\), the exact cubic cannot vanish identically on
the affine plane \(W\) after the invertible fixed change
from digit to actual coordinates. Otherwise its closure
would be a projective plane in the smooth cubic (3).
A smooth cubic threefold cannot contain a plane: along it
the tangential derivatives vanish and the two transverse
derivatives are homogeneous quadrics on that projective
plane, with a common zero over an algebraically closed
field. That would be a singular point. Choose two
actual digit coordinates projecting the plane injectively.
After this affine substitution the original exact
equation is still a nonzero polynomial of degree at most
three in those two bounded integer coordinates. Fix one
coordinate in \(O(K)\) ways; there are at most three roots
of the other, except for at most three fibers where it
is identically zero, each of size \(O(K)\). This gives
\(O(K)\) true points.

**Rank three.** Let \(b=(b_y,b_c,b_v,b_d)\) be a primitive
integer normal of \(W-W\), and \(L_0=(W-W)\cap\mathbb Z^4\).
Its covolume is \(\|b\|\), while
\[
              \det(\Gamma)=\|b\|r^h
\]
for some integer \(0\le h\le3\), as restriction of
the homomorphism \(c\cdot z\bmod r^3\) to \(L_0\)
has image of order \(r^h\). If \(\det(\Gamma)\gg K^2\),
(4) already gives \(O(K)\). Otherwise
\(\det(\Gamma)\ll K^2=o(r^2)\), and hence \(h\le1\)
and \(\|b\|=o(r^2)\).

The restriction of \(c\) annihilates \(L_0\) modulo
\(r^{3-h}\). Because \(b\) is primitive, choose integer
\(w\) with \(b\cdot w=1\); subtracting
\((b\cdot z)w\) from any \(z\in\mathbb Z^4\) proves
\(c\equiv(c\cdot w)b\pmod{r^{3-h}}\).
The proportionality scalar is a unit because the actual
derivative coefficients are units. In particular (2)
implies \(r^2\mid b_v+b_d\); the small height forces
\(b_v=-b_d\) **literally**, and all four \(b_i\) are
nonzero by their unit residues. Thus the rational
hyperplane created by the actual lattice is, in the
original integer roots,
\[
                       b_y y+b_c c+b_v(v-d)=B                 \tag{5}
\]
with \(B\) of polynomial height.

Now fix the real \(y\) in its lane (\(O(K)\) choices).
Let \(h_0=v-d\ne0\) be the genuine terminal gap,
and write \(L(y)=B-b_y y\).
The actual score of the terminal chord is
\(f(y)-f(c)-D\), divisible by \(h_0\).
Since \(b_c c=L(y)-b_v h_0\) by (5), this implies
the exact ordinary divisor condition
\[
    h_0\mid
       b_c^3(f(y)-D)-L(y)^3-k b_c^2 L(y) .                    \tag{6}
\]
No inverse modulo a changing \(h_0\) is needed.
The polynomial on the right is not identically zero:
otherwise \(f(y)-f(L(y)/b_c)=D\) identically; its cubic
coefficient forces the real affine slope to be one,
its quadratic coefficient forces translation zero, then
\(D=0\), a contradiction. At the at most three exceptional
actual \(y\)'s for which (6) has zero right side, choose
the real \(c\) in its lane at cost \(O(K)\) and complete
the terminal score by binary divisors. Otherwise use
the signed divisors in (6) to fix \(h_0\), then (5) fixes
\(c\), then the actual nonzero score completes \(v,d\).
This proves the bound
\[
             \boxed{O_\eta(M^\eta(1+M/m))}
                                                               \tag{7}
\]
for every genuine assigned set of four third-digit lanes.

## 2. Weaker paired signatures and the actual tag cost

At fixed first genuine record in a shared-anchor pair,
(7) applies to an adaptive \(J_1\)-menu of actual lane
quadruples for the second, with upper
\(O(M^\eta H K J_1)\). The ordinary weights are in
\([0,1]\), so the count also bounds the true weighted
pair contribution. The same-anchor same-tag lower of
the original glued source is \(M^{-\eta} H^2/(n^2QJ)\);
at \(m=r^3\) the relative cost is at most
\[
                 M^\eta J J_1 n^{-\varepsilon-2\beta}
]
at \(M\asymp n^2\), with the fixed margins absorbing
logs and subpower factors. Optional true \(pr^3\) lanes
give the additional \(P^{-1}\) whenever the physical
pitch is below \(M\) by a power. More generally its
literal factor is \(K=1+M/(p r^3)\), so there is no
claim of dispersal at a pitch exceeding height.

It is enough to prescribe only the two actual mate
lanes \(y,c\pmod{r^3}\) and the **terminal center**
\(S=v+d\pmod{r^3}\). With the original anchor, the
actual first normalized mate digits yield \(V/r^2\bmod r\)
from the first Hensel relation. The genuine regular
terminal derivative \(f'(S/2)\bmod r\) is a unit,
so the native gap \(t=(v-d)/r^2\bmod r\) follows
from the score residue. Hence both actual terminal
root lanes modulo \(r^3\) follow from the sum and
difference. Equivalently one may name the actual
terminal cofactor
\(\Xi=4V/(r^2t)\bmod r^3\), which pins the unit center
modulo \(r^3\) up to two signs by
\(\Xi\equiv3S^2+4k\pmod{r^3}\).
The actual score is still needed in (5)--(6) and in
completing the last terminal chord. This does not
replace \(D\) by its residue.

In particular, two true records with identical completed
mate lanes and identical terminal cofactors mod \(r^3\)
are a removable sector even though their terminal
cofactors may differ mod \(r^4\) and their exact terminal
scores differ. This is a paired arithmetic cut, not an
inference of concentration on those three tags.

For a *source* deletion, if at most \(J_3\) such actual
lane tuples are supplied per \((r,x,u)\) (also accounting
for any already known actual \(p\) labels), the source
cost is \(O(M^\eta n^2QKJ_3)\). The own prime attaches
by divisors of the real \(x-u\ne0\). Thus it is negligible
at \(m=r^3\) if \(J_3<n^{\varepsilon+2\beta-\xi}\).
Merely partitioning the entire source into all possible
third digits does not give such a menu.

## 3. The exceptional hyperplane has a single small owner ratio

On a genuine nonzero depth-two terminal contact with
ordinary unit center, \(c_v+c_d\) has valuation exactly two.
If the rank-three low-covolume condition held with
\(h=0\), proportionality mod \(r^3\) would contradict
the exact equality \(b_v=-b_d\). Thus the case actually
requiring (6) has \(h=1\), and
\(\|b\|\ll K^2/r=o(r)\). Its real rational ratio of the
two mate coefficients obeys
\[
          b_y/b_c\equiv -f'(x)/f'(u)\pmod{r^2}.
\]
For any two of these exceptional hyperplanes at the
**same actual anchor and native prime**, the two small
rational ratios coincide literally: their cross
determinant is divisible by \(r^2\) and has size
\(O((K^2/r)^2)=o(r^2)\). Their intercept and terminal
coefficient need not be shared.

This reduces the modular obstruction to a single small
owner-direction when a rank-three dense lane really occurs.
It does not imply that such a rational direction occurs for
many independent native primes, nor an upper for the number
of actual terminal lane options. No global same-anchor
fourth bound is asserted.

[Exact regression](../experiments/same_native_third_digit_lattice_checks.py)
checks an actual four-residue Taylor lattice with rank exactly three
in its small physical digit box, index (r) in the resulting primitive
normal plane and opposite terminal coefficients. It independently
checks the terminal divisor identity on genuine same-native cubic
records at (p=5,r=11) with shared literal
(D=-164396202110), including two distinct terminal cofactors that
agree mod (r^2) even though the actual height is below (r^4/2).
The rank-three lattice fixture tests the Taylor geometry, not a
large family of actual scalar solutions.
