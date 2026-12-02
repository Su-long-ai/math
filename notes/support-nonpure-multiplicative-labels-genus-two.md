# Non-pure two multiplicative labels on the rational-root and bounded cubic-class sectors

**An unconditional arithmetic closure on the stated sectors, even without a supplied ordinary shift.** For depressed \(f(z)=z^3+\kappa z\), \(\kappa\ne0\), let \(t\) be the exact signed quartet level, \(h\) its first signed moment, and \(K\) its [intrinsic full cross-gap product](support-intrinsic-cross-product-squareclass.md). Set
\[
       L_t(H)=4t-H^3-4\kappa H,\qquad C_t(h)=hL_t(h).
\]
For fixed nonzero \(t\), suppose the cubic \(L_t(H)\) has a rational root. Then the two signed classes
\[
                      \operatorname{sf}(C_t(h)),\qquad \operatorname{sf}(K)
\]
determine a divisor-sized list of genuine nonterminal four-root records, uniformly in the input height. The same conclusion holds for irreducible \(L_t\) when its cubic root field has sublogarithmic \(2\)-class rank. Section 3 quantifies the class-rank loss in general. This does not claim a small class rank for every cubic level or an uncolored eighth moment. Pure cubes have a separate elementary reduction.

## 1. Squareclass splitting and the real genus-two curve

All true normalized roots, \(t,h,\kappa\) have polynomial height in \(M\). Exclude the already paid \(h=0\) and \(L_t(h)=0\) terminals of the intrinsic cross-product lemma. Write the supplied nonzero signed class \(\mathfrak c=\operatorname{sf}(C_t(h))\). Since \(\gcd(h,L_t(h))\mid 4t\), there are only \(M^{o(1)}\) possible signed squarefree factor pairs \(\lambda,\nu\) in
\[
       h=\lambda r^2,\qquad L_t(h)=\nu s^2,\qquad r,s>0 .
\]
Indeed primes outside \(4t\) that occur in \(\mathfrak c\) can be assigned to one of the two factors, and only primes dividing \(4t\) can occur in both and disappear from the combined class. The prime supports have divisor size.

For one such pair, the exact residual equation is
\[
                   \nu s^2=4t-\lambda^3r^6-4\kappa\lambda r^2.          \tag{1}
\]
In characteristic zero, if \(L_t\) has three distinct roots and \(t\ne0\), these roots are all nonzero, and their pullbacks under \(H=\lambda r^2\) give six distinct geometric roots. Thus the smooth projective curve of (1) has genus two. No uniformly bounded number of points on *arbitrary* sextics is being assumed.

If the cubic has a multiple root \(e\), it is rational (and integral, by monicity after changing sign), and nonzero for \(t\ne0\). The depressed shape gives \(L_t(H)=-(H-e)^2(H+2e)\). Outside the excluded zero factors the second class then fixes \(\operatorname{sf}(h+2e)=\operatorname{sf}(-\nu)\), so \(\lambda r^2-\operatorname{sf}(-\nu) v^2=-2e\ne0\) is a uniform quadratic norm after multiplying by \(\lambda\). That singular case has divisor cost already.

## 2. Both elliptic quotients have the same rational 2-torsion admission

For separable \(L_t\), let \(\mathcal C\) be the smooth genus-two curve just constructed. Its two concrete degree-two quotient maps are
\[
\begin{array}{lll}
 E_1:&\nu Y^2=4t-\lambda^3X^3-4\kappa\lambda X, &(X,Y)=(r^2,s),\\[2mm]
 E_2:&\nu Y^2=4tX^3-4\kappa\lambda X^2-\lambda^3, &(X,Y)=(r^{-2},s/r^3).
\end{array}
\]
They have the involutions \((r,s)\mapsto(-r,s)\) and \((r,s)\mapsto(-r,-s)\). Both cubic polynomials have distinct roots and nonzero leading coefficient; the rational maps extend to the smooth projective models. Pullbacks of their differential forms \(dX/Y\) are \(2r\,dr/s\) and \(-2\,dr/s\). These are a basis of the two-dimensional holomorphic differential space of \(\mathcal C\). The sum of the induced Jacobian homomorphisms therefore gives an isogeny \(\operatorname{Jac}(\mathcal C)\longrightarrow E_1\times E_2\) over \(\mathbb Q\).

Choose one root \(e\ne0\) of \(L_t(H)\) and put \(F=\mathbb Q(e)\). This has degree at most three. The \(X\)-coordinates \(e/\lambda\) on \(E_1\) and \(\lambda/e\) on \(E_2\), with \(Y=0\), are nonzero rational \(2\)-torsion points **over \(F\)**. In particular they are both rational over \(\mathbb Q\) when the cubic has a rational root. The need for a root on both quotients is why passing only to the elliptic quotient \(r^2\) does not, on its own, prove a rational point count on the genus-two curve.

## 3. The rank is subpower unless the cubic 2-class rank intervenes

Translate each of those \(2\)-torsion points to \(X=0\), make the cubic monic by multiplying \(X,Y\) by the original leading coefficient, and rescale by \((X,Y)\mapsto(d^2X,d^3Y)\) for a rational integer \(d\) clearing the remaining denominators. This gives \(Y^2=X(X^2+aX+b)\) over \(\mathcal O_F\), with both \(b\) and \(b'=a^2-4b\) nonzero and algebraic coefficients of polynomial height. Conjugate sizes are polynomial as well: the norm of \(e\) divides a nonzero fixed power of \(4t\), so its reciprocal and the rational integer needed to make it integral have polynomial height. Smooth elliptic curves here ensure the original cubic and the dual model do not have colliding torsion roots.

Use standard [degree-two isogeny descent, Silverman–Tate Chapter III](https://doi.org/10.1007/978-3-319-18588-0_3). The squareclass homomorphism \(X\) at ordinary points (with \(X\)-class \(1\) at infinity and \(b\) at the torsion point) has kernel the image of the dual isogeny, and likewise for the dual \(Y^2=X(X^2-2aX+b')\). Thus the rank is at most the sum of the dimensions of these two images. Away from prime ideals dividing \(b\), valuations of an \(X\)-class are even: for negative valuation the cubic leading term dominates, and for positive valuation the unit \(b\)-term dominates. The same applies to \(b'\) for the dual. For any finite set \(S\) of primes of \(F\), classes with all odd valuations in \(S\) have dimension at most
\[
             |S|+O([F:\mathbb Q])+\rho_2(F),\qquad
             \rho_2(F)=\dim_{\mathbb F_2}\mathrm{Cl}(\mathcal O_F)[2].
\]
Indeed record the parity vector at \(S\). In its kernel the principal fractional ideal is the square of an ideal whose class is \(2\)-torsion; if that class is trivial the element is a unit modulo squares. The latter adds only \(O([F:\mathbb Q])\) dimensions by Dirichlet's unit theorem.

The number of prime ideals dividing \(b\) or \(b'\) is \(O(\log M/\log\log M)\) uniformly, since the nonzero algebraic integer norms are \(M^{O(1)}\) and \([F:\mathbb Q]\le3\). Applying the preceding bound to both elliptic quotients and using the rational isogeny gives
\[
    \operatorname{rank}\operatorname{Jac}(\mathcal C)(\mathbb Q)
        \le O(\log M/\log\log M)+4\rho_2(F).
\]
Finally [Dimitrov–Gao–Habegger, Theorem 1.1](https://arxiv.org/pdf/2001.10276) gives \(\#\mathcal C(\mathbb Q)\le C_0^{1+\mathrm{rank}}\) with an absolute \(C_0\) in genus two over \(\mathbb Q\). Thus the actual \(h\) list from the supplied \(\mathfrak c\) is
\[
                       M^{o(1)} C_0^{4\rho_2(F)} .
\]
In the rational-root sector \(F=\mathbb Q\), the class term is zero. It is also subpower whenever \(\rho_2(F)=o(\log M)\), for example over bounded root fields, or if a uniform subpower bound on the relevant \(2\)-class group sizes is supplied. This proof neither assumes a rank conjecture nor hides a variable class-number factor in \(M^{o(1)}\).

## 4. Intrinsic two-label bookkeeping and the zero projected level

On any listed nonterminal \(h\), prescribing \(\operatorname{sf}(K)\) determines divisor-many full true rows by the intrinsic quadratic norm at fixed \(t,h\). There is therefore a moving-menu statement on the original eight-root count: once the first full block at a **good level as above** is known, a menu entry of
\[
                \big(\operatorname{sf}(C_t(h_1)C_t(h_2)),\
                      \operatorname{sf}(K_1K_2)\big)
\]
gives divisor-many nonterminal partners in the rational-root sector, or with subpower cubic-class cost. The terminals were paid at original \(n^4 M^{o(1)}\) separately. The raw upper is \(M^{o(1)}(n^4+\sum J_{\rm actual})\) on that sector, where \(J_{\rm actual}\) denotes the actual menu sizes, and the product labels are invariant under the two recuts within either fixed quartet. This does not predict a small menu and is not transferred to normalized prime weights.

At the zero projected level \(t=0\) the non-pure arithmetic collapses separately:
\(C_0(h)=-h^2(h^2+4\kappa)\). For \(C_0(h)\ne0\), supplying \(\mathfrak c\) gives the nonzero quadratic norm \(h^2+\mathfrak c u^2=-4\kappa\); thus it recovers \(h\) at divisor cost without any curve theorem. The zero \(C_0(h)\) possibilities were already covered as terminals in the intrinsic note. This is a genuine two-label colored projected chord-pair bound; it does not count arbitrary same-score projected codegrees without the labels.

## 5. An unconditional \(M^{1/4+\eta}\) fallback at every level

The genus-two model itself gives a residual-free power bound even when the cubic class rank is not small. At any separable nonzero level, (1) is absolutely irreducible (its sextic has six simple roots). Its actual box sizes are
\[
      B_1\ll (M/|\lambda|)^{1/2},\qquad
      B_2\ll (M^3/|\nu|)^{1/2},
\]
up to constants for the fixed cubic, with bounded coordinates treated directly. Apply the [lopsided Bombieri–Pila theorem, Chow–Dietmann Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6). The nonzero monomials \(r^6,s^2\) give \(T\ge\max(B_1^6,B_2^2)\), so its bound is
\[
   M^\eta\min(B_1^{1/2},B_2^{1/6})
       \ll M^\eta
        \min\big((M/|\lambda|)^{1/4},(M^3/|\nu|)^{1/12}\big).
\]
This is at most \(M^{1/4+\eta}\) actual ordinary shifts, with no elliptic-rank or class-number hypothesis. Coefficients can have either sign; irreducibility, not a definite real norm, is the determinant-method input. If \(\mathfrak c>0\), the real sign \(C_t(h)>0\) also gives \(|h|\ll_\kappa (1+|t|)^{1/3}\); one may substitute this shorter bound for \(M\) in \(B_1\). Repeated and zero levels already have the separate elementary treatments above.

After the intrinsic cross-product norm is used at each resulting \(h\), the **same** original two-label moving menu now costs
\[
              O_{\eta}\!\left(M^\eta
                    \left[n^4+M^{1/4}\sum J_{\rm actual}\right]\right)
\]
without any restriction on the cubic root class group. In particular at \(M\asymp n^2\), a supplied menu of at most \(n^{1/2}\) entries per first block is paid at the raw \(n^{5+o(1)}\) scale for every non-pure fixed cubic, with neither ordinary shift nor an individual recut class supplied. The larger menu allowance in the divisor-sized rational-root/low-class sector remains valid. Arbitrary moving menus and normalized scalar cancellations are not resolved.

For example a true positive block \((x,y,z,w)=(1,3,6,10)\) for \(\kappa=6\) gives \(t=770,h=2\) and \(L_t(14)=0\). Here \((\lambda,r,\nu,s)=(2,1,21,12)\), \(C_t(h)\) has class \(42\), and \(K\) has class \(70\); its ordinary shift is nonterminal even though the level polynomial has a different rational root. [Exact arithmetic regression](../experiments/check_support_nonpure_multiplicative_labels.js) verifies actual positive and signed quartets, both quotient models, torsion roots and the repeated/zero-level norms. The unrestricted scalar eighth remains open.
