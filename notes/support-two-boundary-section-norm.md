# Original two-boundary quadratic sections and their true head norm price

This refines the genuinely variable-coefficient bidegree-\((2,2)\) alternative in the [two-slope norm checkpoint](https://github.com/Su-long-ai/math/blob/ea37b272/checkpoints/solo-two-slope-norm-receiver.md). It does **not** say that every carrier with two Newton slopes on each boundary has few physical rows. It addresses the putative *sections after revealing one actual chord head*, first for the opposite gap alone, then for the complete original opposite chord.

Use the same actual strict injective tail \(A\), \(n=|A|\), fixed cubic \(f(X)=X^3+\kappa X\), and true nonzero level \(t\) as in the [original two-boundary test](https://github.com/Su-long-ai/math/blob/87ef0e9a400e6a7d7adb272e151809976e7f37df/notes/original-two-chord-surface-boundaries.md). In particular \(j=x-y\), \(k=u-v\), \(g=f(x)-f(y)\), \(h=g-t=f(u)-f(v)\) are all live. Denote \(L=M^{o(1)}\). A fixed \(O_D(1)\) upper head menu costs \(O_D(Ln)\) actual rows, by choosing the other root and paying the nonzero binary opposite score. The same applies on exchanging the two actual chords. No residue root is added.

Consider one irreducible rational carrier, both gaps of degree at most two, with two distinct Newton slopes in \([0,1]\) at **each** boundary. Its degree is fixed. We can use polynomial coefficient height when the carrier is power-rich: otherwise two linearly independent degree-bounded equations containing the same original points would put them in a bounded-degree curve and cost \(O_D(n)\) actual rows by the finite raw lift and a raw-coordinate slice. Thus bounded-size minors of the integer point-evaluation matrix recover the original primitive rational equation at height \(M^{O_D(1)}\). A nonrational geometric component also costs \(O_D(n)\) by conjugacy and the same raw-curve count. Neither argument assigns a finite menu to a different carrier per physical row.

## 1. The quadratic gap does not split over a generic actual head

Write
\[
 F(J,K,G)=(G-t)a(J,G)+b(J,G)K+c(J,G)K^2 .
\]
At \(G=t\) the genuine two-slope assumption means \(a,b,c\) all have nonzero restriction. Indeed three affine Newton weights \(m_i+i\theta\) with integral \(m_i\) and two different ties in \([0,1]\) must switch \(2\to1\to0\) at \(0,1\), so \(m_2=m_1=m_0-1\); a common \(G-t\) factor is removed. In particular the quadratic discriminant \(\Delta=b^2-4(G-t)ac\) restricts at \(G=t\) to the nonzero square \(b(J,t)^2\).

Reveal the actual first head \(x=X\) and use the genuine other signed head \(Z=-y\). Then
\[
 J=X+Z,\qquad G=f(X)+f(Z).
\]
This is a quadratic extension of rational function fields with deck involution \(X\leftrightarrow Z\) and square class
\[
                 D_+(J,G)=\frac{4G-J^3-4\kappa J}{3J}.
\]
Suppose the discriminant after substitution were a square over \(\overline{\mathbb Q(X)}(J)\). In \(\mathbb Q[X,J]\) its square class is then represented by a factor \(A(X)\) independent of \(J\). One way to see this is to factor the \(J\)-polynomial in the UFD: each irreducible primitive factor of positive \(J\)-degree is separable in characteristic zero, and the different factors stay coprime after extending the constant field. Thus all their multiplicities must be even. The deck involution gives \(A(X)/A(Z)\) square in \(\mathbb Q(X,Z)\). Its vertical and horizontal irreducible divisors are disjoint, so \(A\) is a rational constant times a square already. Consequently over \(\mathbb Q(J,G)\) the class of \(\Delta\) must be \(c_0\) or \(c_0D_+\) for a rational \(c_0\).

The \(c_0D_+\) option is impossible: at \(G=t\) both sides are units at the generic boundary, and \(D_+(J,t)\) has a simple pole at \(J=0\), whereas \(\Delta(J,t)\) is a square. The \(c_0\) option with \(c_0\) square contradicts irreducibility of the quadratic carrier, and nonsquare constant \(c_0\) cannot give a physical rational K root on the generic chart. In fact its normalized nonzero boundary square already makes \(c_0\) square in \(\mathbb Q(J)\), hence in \(\mathbb Q\). Thus the quadratic in \(K\) over the generic actual \(X\)-head is **geometrically irreducible**. Non-geometric exceptional head specializations number \(O_D(1)\), by the leading coefficients, discriminants of the primitive factors and pairwise resultants in \(J\). Every such exposed actual head is genuinely paid.

This is stronger than testing the pre-specialization abstract \((J,G)\)-quadratic alone. Both chord orientations have the conclusion, and it removes no actual genuine two-slope carrier merely for being irreducible.

## 2. A geometric original lower midpoint section has a real early norm price

Work over \(K_0=\mathbb Q(X)\), and put
\[
 h_X(J)=f(X)+f(J-X)-t,\qquad
 \mathcal L=K_0(J,K),\qquad
 D_-=\frac{4h_X(J)-K^3-4\kappa K}{3K}.
\]
Here \(K\) satisfies the just-proved irreducible quadratic after the actual upper head substitution. On a physical row \(D_-=(u+v)^2\). The geometric irreducibility from §1 makes \(\mathcal L/K_0\) regular. If the original lower midpoint becomes rational after extending the constant field to \(\overline{K_0}\), then
\[
                            D_-=A(X)\,R^2\quad\text{in }\mathcal L        \tag{1}
\]
for \(A(X)\in K_0^\times,\ R\in\mathcal L^\times\). Indeed a quadratic subextension of the regular constant base change comes from a quadratic extension of \(K_0\); if the class is already trivial use \(A=1\). The case \(D_-\equiv0\) has only the exact opposite sign alias \(u=-v\), excluded here.

The monic cubic \(h_X(J)\) is irreducible over \(K_0\), even after extension to \(\overline{\mathbb Q}(X)\). The plane cubic \(f(X)+f(Z)=t\) has no line: the leading direction of any line would be \(Z=\zeta(-X)+b_0\), \(\zeta^3=1\); the quadratic coefficient forces \(b_0=0\) and the constant then forces \(t=0\). A cubic without a line is irreducible. On its simple prime divisor \(h_X=0\), the opposite gap quadratic has two distinct unramified branches with residue field \(K_1=K_0[J]/(h_X)\), namely
\[
                   K=0,\qquad K=k_0(J)=-b(J,t)/c(J,t).
\]
The second is not the zero function. The quotients are well-defined at the generic residue \(J\) because it is not constant over \(\mathbb Q\).

On the nonzero branch, whenever the displayed residue is nonzero, (1) implies
\[
 A(X)\equiv \operatorname{Norm}_{K_1/K_0}
       \left(-\frac{k_0(J)^2+4\kappa}{3}\right)
                     \pmod{K_0^{\times2}}.                              \tag{2}
\]
Indeed \(A(X)\) is a unit at this divisor and the norm of its restriction has degree three, which is odd. If \(\kappa\ge0\), this is strictly negative at all good real \(X\): the three roots of the real \(h_X\) form an odd number of real roots and complex conjugate pairs, the real factors inside the norm are all negative, and the complex pairs positive. For pure cubes the precise norm class is just \(-3\). Therefore (1) cannot hold on any genuinely rich physical carrier for \(\kappa\ge0\). At an actual row with \(A(X)\) finite nonzero, evaluation of \(R\) is legitimate at the smooth point of the projected surface: \(R^2=D_-/A(X)\) is regular there, so \(R\) is integral over the normal local ring. The singular locus is a bounded-degree curve, and the finitely many excluded \(X\) values cost \(O_D(Ln)\). Since a private real physical row has \(D_->0\), negative \(A(X)\) is impossible.

**Consequence.** For \(\kappa\ge0\), every genuinely rich carrier surviving both true slope tests has generic original fixed-head curve of degree **four** over its actual first mate (two K choices, then two opposite midpoint choices), geometrically irreducible. The same holds after exchanging the actual chords. This is a statement about the raw four-root lifts, not an extrapolation from independent \(j,k,g\) boxes.

## 3. A nonconstant boundary norm pays the geometric section for either sign of \(\kappa\)

There is also a general positive counting price rather than only a sign test. Write \(k_0=P/Q\) with \(P,Q\) of degree at most two in \(J\). The square class in (2) is represented by
\[
           -3\,\operatorname{Res}_J(h_X(J),P(J)^2+4\kappa Q(J)^2).        \tag{3}
\]
If the residue on the zero branch is nonzero, there is a second necessary norm class
\[
        \operatorname{Norm}_{K_1/K_0}
                      \left(-4\,\frac{b(J,t)+\kappa a(J,t)}{3a(J,t)}\right) .
                                                                         \tag{4}
\]
This comes from \(K=-[a(J,t)/b(J,t)]h_X+O(h_X^2)\), not from declaring the \(K=0\) metadata an actual raw point. Removing denominator squares in (4) again gives the resultant of \(h_X\) with a product of two polynomials each of degree \(\le2\) in \(J\). For (3) the factors of degree \(\le2\) are over the fixed field \(\mathbb Q(\sqrt{-\kappa})\).

There is a controlled continuation when either residue is identically zero. For that branch \(\kappa\ne0\) and its constant residue gap is a simple root of \(k^3+4\kappa k=0\) (zero or a nonzero rational critical gap). Let \(k_*(h)\) be the exact formal solution \(k^3+4\kappa k=4h\) through that root. In
\[
                            F(J,k_*(h),t+h)
\]
the first nonzero coefficient in \(h\) is a polynomial of degree \(\le2\) in \(J\); it exists because the cubic \(k^3+4\kappa k-4h\) is irreducible over \(\mathbb Q(J,h)\) and \(F\) has \(K\)-degree two. By the simple derivative of the quadratic \(F\) at its boundary root, the first difference between its actual \(K\) branch and \(k_*\) is this coefficient divided by a polynomial of degree \(\le2\). The exact numerator \(4h-K^3-4\kappa K\) has the same order, with a constant nonzero derivative multiplier. For \(D_-\) the order is unchanged on the nonzero branch, and decreases by one on the zero branch (whose leading \(K/h=1/\kappa\) in this exceptional case). An odd order immediately rules out (1). An even order gives, after division by the corresponding square power of \(h_X\), a nonzero residue whose square class is a constant times a ratio of polynomials each of degree \(\le2\) in \(J\). Its norm has the same format as (3)–(4). All degrees and coefficient heights are bounded in terms of the original fixed degree and original arithmetic height. For instance the order of contact is bounded by the nonzero resultant with the cubic, a bounded-degree polynomial in \(h\).

Here is the count for any of the resulting norm classes. For a root \(r\) of one of the boundary polynomials, its resultant factor in the actual revealed head is
\[
                  f(X)+f(r-X)-t
           =3rX^2-3r^2X+r^3+\kappa r-t .
\]
For \(r=0\) this is the nonzero constant \(-t\); otherwise its degree is two. Thus after removing square factors the polynomial representative \(W(X)\) has **even** squarefree degree. All its roots are in a Galois extension of \(\mathbb Q\) of bounded degree and 2-power order: split the at most quadratic boundary polynomials over the fixed quadratic field, and then split the at most quadratic factors in \(X\). The total field is obtainable by Galois-stable successive quadratic adjunctions. It suffices to take the splitting field of the squarefree \(W\), which ramifies only at a polynomial-height set of exceptional prime factors.

If \(W\) has positive degree, the requirement \(W(x)\in\mathbb Q^{\times2}\) has only \(L\) actual \(x\)'s:
* For degree two, completing the square gives a fixed nonzero quadratic norm at polynomial height. The fixed-height divisor and unit argument from the [two-slope norm receiver](https://github.com/Su-long-ai/math/blob/ea37b272/notes/original-two-slope-norm-receiver.md) applies.
* For degree at least four, use [Evertse–Silverman, Theorem 1(b)](https://ir.cwi.nl/pub/1788/1788D.pdf): invert the leading coefficient and discriminant primes of the squarefree polynomial and take its bounded-degree splitting field \(E\). The bound is exponential in the number of inverted primes and in \(\operatorname{rk}_2\mathrm{Cl}(E)\). Both are \(O_D(\log M/\log\log M)\). For the latter take the everywhere-unramified elementary-2 class field of \(E\); it is Galois over \(\mathbb Q\) with 2-group, ramified only over the same finite support. The generator rank of that 2-group is bounded by the number of supported rational primes plus \(O(1)\), since its elementary-2 quotient corresponds to rational square classes on that support. Schreier for the subgroup of index \([E:\mathbb Q]\) gives the class-rank bound. Clear a square denominator before the integral test. Bounded exceptional zeros of \(W\) use the fixed-head count.

Multiplying these \(L\) early true head values by the \(Ln\) physical completion count pays the entire section branch on the **original fixed level**. No root of \(h_X=0\), no residue of \(K\), and no field element from the 2-class argument has been offered as a free original fifth root. If any available norm is a constant nonsquare, that branch has no generic rational physical rows. If all available norm classes are constant squares, these tests do not yet exclude the geometric section for \(\kappa<0\); an exact example of a boundary constant for which sign/degree alone cannot help is \(\kappa=-1,\ k_0=1\), for which (2) is the square class 1. This is not a construction of a rich carrier. It points to the actual further obstruction: classify simultaneous square-resultant cancellations, or avoid them by a different original boundary.

## 4. Scope and verification

All prices above are at one original exact \(t\). On an original product of rosters, a paid part of \(O_D(Ln)\) rows is multiplied by its actual opposite roster weight; this is a genuine deletion from a superlinear hard level and not a count over independently chosen heads. We did not prove that the remaining geometrically irreducible degree-four curves have only subpower true points, nor that all hard rows lie on carriers in this bidegree. The unrestricted eighth moment is open.

The [exact regression](https://github.com/Su-long-ai/math/blob/9850d7fd10afe175ed41743bee9c0419e2ffe839/experiments/support-two-boundary-section-norm.js) performs 3,344 cubic-field multiplication determinant tests, 1,671 strict sign checks, and tests true incidence of \((8,2;16,23)\) on a level-\(8523\) varying-coefficient two-boundary carrier at \(\kappa=-4\). Its first-head norm representative is genuinely negative on that row; the row tests the necessary norm, not geometric richness.
