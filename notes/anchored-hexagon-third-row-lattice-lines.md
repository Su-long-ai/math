# Forced affine lines in one actual third square row

This is a local curve cover for the [true two-anchor depth-two
flower](depth-two-hexagon-fixed-own-chord-flowers.md). The lines are
in the two contact digits, rather than supplied ordinary–square
curves or supplied exact third centers. Summing arbitrary third
rows is not resolved.

Let \(f(T)=T^3+kT\), all actual roots be of size \(O(M)\) in the
same nonzero-sign injective piece, \(M\asymp n^2\), and
\(q\asymp Q=n^{1/2+\beta}\), \(0<\beta<1/2\). Use positives
\(x,a,b\) and negatives \(y,c,d\). Fix the two real anchors
\(x,y\) and their exact nonzero four-root score \(d_0=f(y)-f(x)\).
Assume
\[
 f(a)+f(b)-f(c)-f(d)=d_0,\qquad
 q^2\mid a-y,\ c-x,\ b-d,\qquad q\nmid f'(x).
\]
All six actual roots are distinct. It is optional to retain the
other true matching \(p\mid x-y,a-d,b-c\), where \(p\ne q\)
is prime and \(p\asymp n^\alpha\) with \(0<\alpha<1-2\beta\).
When those residues are omitted, use \(p=1\) in all formulas.

## 1. The actual lattice supplies a line cover

Fix an actual \(a\) and the third contact's true square row
\(r=d\bmod q^2=b\bmod q^2\). With
\[
 A_0=(a-y)/q^2,\qquad C=(c-x)/q^2,\qquad
 \lambda=(b-d)/q^2,\qquad U_0=M/q^2
\]
the two moving digits \(C,\lambda\) have magnitude \(O(U_0)\).
Division of the scalar relation by \(q^2\) and Taylor expansion
gives the genuine congruence
\[
 f'(x)C-f'(r)\lambda\equiv f'(y)A_0\pmod{q^2}.
\]
The optional own contact gives
\(C-\lambda\equiv(a-x)q^{-2}\pmod p\), as \(d\equiv a\) and
\(c\equiv b=d+q^2\lambda\pmod p\).
Thus \((C,\lambda)\) lies in an affine translate of a lattice
\(\Lambda\subset\mathbb Z^2\) of covolume \(p q^2\). Indeed the
coefficient of \(C\) in the first congruence is a \(q\)-unit,
and its coefficient in the second is 1; their simultaneous
map is surjective by CRT.

Choose a shortest nonzero vector \((u,v)\) in the infinity norm,
and write \(\ell=\max(|u|,|v|)\). Pigeonholing a square grid of
area greater than \(p q^2\) gives \(\ell\ll q\sqrt p\), which is
less than \(q^2\) for all large \(n\) in the stated parameter
range. Necessarily \(v\ne0\): otherwise \(q^2\mid u\) by
\(q\nmid f'(x)\). Differences of any two lattice points have
cross product with \((u,v)\) divisible by \(p q^2\), the lattice
covolume. The cross product has magnitude \(O(U_0\ell)\) in
the short box, so the affine lattice points in it lie on at most
\[
        O\bigl(1+U_0\ell/(p q^2)\bigr)
        \quad\text{parallel lines}\quad
        u\lambda-v C=j .
\tag{1}
\]
The cover is obtained before knowing the moving roots within the
row; the line labels may be found from the congruence translate
and the box. There is no supplied exact length or center.

## 2. Each line has divisor-many actual completions, except for a thin set of mates

On one line use \(v C=u\lambda-j\).
The exact scalar equation writes
\[
 f(c)-f(a)+d_0=f(d+q^2\lambda)-f(d),
\]
and its right side is divisible by \(\lambda\ne0\).
Since \(vc=v x+q^2(u\lambda-j)\), substitution and multiplication
by \(v^3\) show that \(\lambda\) divides
\[
 R_j=(v x-q^2j)^3+k v^2(v x-q^2j)
                         +v^3(d_0-f(a)).
\tag{2}
\]
This is an integer of polynomial height. If \(R_j\ne0\) there are
\(O(M^\eta)\) choices of the genuine nonzero \(\lambda\), for which
the line fixes \(C\), and the scalar equation fixes \(d\) up to at
most two roots of a quadratic with nonzero leading coefficient
\(3q^2\lambda\). Then \(b,c\) are determined. No square congruence
was substituted for the scalar equality in this step.

If \(R_j=0\), the rational number \(c_*=x-q^2j/v\) satisfies the
monic equation \(f(c_*)=f(a)-d_0\). It is integral, of size \(O(M)\),
and \(d_0\ne0\). At the fixed two anchors there are only \(O(M^\eta)\)
actual \(a\)'s permitting any such integer \(c_*\), independent of
\(p,q,r,j\). In fact the nonzero gap \(a-c_*\) divides \(d_0\) by
the exact binary cubic difference, and for any fixed gap the
same equation is quadratic with nonzero leading coefficient.
These exceptional actual \(a\)'s can be budgeted once over the
whole anchor: each nonzero \(a-y\) determines at most one
band \(q\) by its square factor, choose \(c\) in the actual
\(q\)-light row of \(x\), and complete the exact nonzero opposite
score pair \(b,d\) by the binary divisor bound. The target cannot be
zero by six distinctness on the injective piece. The exceptional
anchor budget is \(O(M^\eta n/Q)\) using the stated light cap.

For every other \(a\), (1) and (2) give the rigorous local cap
\[
 O\!\left(M^\eta\bigl(1+U_0\ell/(p q^2)\bigr)\right)
       \ \ll\ M^\eta\bigl(1+n^{1/2-3\beta-\alpha/2}\bigr)
\tag{3}
\]
at the **true third square row**, with \(\alpha=0\) when \(p=1\).
In particular \(\ell\ll p q^2/U_0\) gives a bounded line cover
and a subpower count for that row. The coarser bound in (3)
still saves a fixed power from \(n/Q\) in the stated window.

## 3. A short-slope union that can be summed

Assume the \(x\)-row and \(r\)-row are derivative-separated
modulo \(q\), assume \(q>3\), and retain \(q\nmid r\).
For a cutoff \(L<q\), rows with \(\ell\le L\) have
\(q\nmid u v\) if both row derivatives are units, as in the
retained branch: \(q^2\mid u f'(x)-v f'(r)\), and a zero
coordinate would now force both zero. Each particular \((u,v)\)
therefore fixes \(f'(r)\bmod q^2\). On \(q\nmid r\), the
quadratic \(f'(r)=3r^2+k\) has at most two such lifts modulo
\(q^2\), by its unit derivative \(6r\) at each mod-\(q\) root.
With \(p\) retained, \(u\equiv v\pmod p\), and \(u=v\ne0\)
would contradict derivative separation. There are then no
such slopes when \(2L<p\), and otherwise \(O(L^2/p)\):
there are \(O(L/p)\) choices of nonzero \(u-v\) and \(O(L)\)
choices of \(v\). Without \(p\), use \(O(L^2)\).

Thus the anchor count in the union of these short-slope rows is
\[
 O\!\left(M^\eta\left[
 \frac nQ+
 n\,\frac{L^2}{p}\left(1+\frac{U_0 L}{p q^2}\right)
 \right]\right),
\tag{4}
\]
with \(q\) in the last size factor replaceable by \(Q\) up to
constants. This uses the unique \(q\) for each actual \(a\)
again. It needs no menu of third rows as input: the rows in
(4) are selected by the indicated lattice condition.

The \(q\nmid r\) omission in this last selection can itself be
paid at the global hexagon scale, on the regular branch.
If \(q\mid r\) then both endpoints \(b,d\) are in
\(A_q=A\cap q\mathbb Z\). By the regular [mixed sixth cell
bound](depth-two-hexagon-mixed-cell-incidence.md#1-a-weighted-sixth-estimate-for-an-individual-true-cell),
sum the two unrestricted cell masses and the one restricted
mass to get \(O(M^\eta n^2|A_q|)\) for fixed \(q\) before
reattaching the bounded choices for the true own prime.
Since the actual roots here are nonzero, divisors give
\(\sum_q|A_q|\ll M^\eta n\). This pays \(O(M^\eta n^3)\)
for the omitted branch, not a uniform per-anchor upper.

Formula (4) cuts a genuine low-slope class when
\((L^2/p)(1+U_0L/(pQ^2))\) is below the anchor's excess by
a fixed power. Nothing here implies that most third rows
have short slope or permits the cap (3) to be summed over
all possible true third rows at the linear anchor scale.
