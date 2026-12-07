# The exact two shared-head gap test on ordinary-moment quadric carriers

**Unrestricted scalar eighth moment OPEN.** Use the genuine ordinary-moment quadric left by [two physical mixed-degree-four recuts](https://github.com/Su-long-ai/math/blob/de19e5767a2f0bddcc8df970a9003bf69ebc2573/notes/support-bilateral-mixed-quartic-recut.md). On a nonzero actual signed level, write
\[
 h=a+b+c+d,\quad \sum f(a_i)=t\ne0,\quad f(z)=z^3+\kappa z.
\]
The physical signed slots are obtained from original positive/negative slots by multiplying the latter by \(-1\); squared coordinates retain the original signs in the ordinary second moment. Take a geometrically integral raw degree-six carrier (the entire complete intersection of the signed cubic with the quadric)
\[
 \lambda(a^2-b^2+c^2-d^2)+\mu h^2+\alpha_a a+\alpha_b b+
                          \alpha_c c+\alpha_d d+\beta=0.                  \tag{1}
\]
Here \(a,c\) are the two same-sign sorts of the original second moment, and \(b,d\) the other two. Fixed rational coefficients may have polynomial height; this matters for the arithmetic menu, not the degree classification.

**Physical projection:** at the *same actual head* \(a\), take \(U=a+b,\ V=a+c\). These are one genuine cross-sign difference and one genuine same-sign sum of ordinary original roots. They are not the two disjoint chord gaps. The actual degree of \(S\to(U,V)\) is 5 if \(\lambda\ne0\). If \(\lambda=0\), it is 5 when \(\delta=\alpha_a-\alpha_b-\alpha_c+\alpha_d\ne0\) and at most 4 otherwise. Given any two actual exact labels \(U,V\), the decoder has at most 7 completions, including its nongeneric fibres.

Apply the same test keeping \(a,c\) fixed and choosing \(d\) instead of \(b\). If **both** actual shared-head projections have degree at most 4, then \(\lambda=0,\ \alpha_a=\alpha_c,\ \alpha_b=\alpha_d\); the whole exact layer is already \(Ln\) by the [repeated-slope ordinary-moment receiver](https://github.com/Su-long-ai/math/blob/86075c484f7e60e56b85b6e48e3631f14aa3c517/notes/support-repeated-ordinary-quadric-price.md). The two shared-head degree hypotheses are a new sufficient condition; no actual supplier for both restrictions is claimed.

## 1. A generic quintic for the true carrier

Set \(b=U-a,\ c=V-a,\ d=h+a-U-V\). The quadric is
\[
                 D(U,h)a+P(U,V,h)=0,\quad
                  D=2\lambda(2U-h)+\delta,
\]
where \(P=\lambda[-U^2+V^2-(h-U-V)^2]+\mu h^2+
\alpha_bU+\alpha_c V+\alpha_d(h-U-V)+\beta\). In particular \(P\) is quadratic at most in \(h\). The score equation has degree two in \(a\) and leading coefficient \(3h\), since cubic terms cancel, and its coefficient of \(a\) is \(3(2UV-2Uh-2Vh+h^2)\).

If \(\lambda\ne0\), the unique pole of \(a=-P/D\) for generic \((U,V)\) is \(h_0=2U+\delta/(2\lambda)\): after substitution, the coefficient of \(UV\) in \(P(U,V,h_0)\) is \(2\lambda\ne0\). The cleared score equation at \(h_0\) is \(3h_0P(U,V,h_0)^2\ne0\) in the generic field. At infinity, \(a\sim\gamma h\) (with \(\gamma\) allowed to be zero) and the resulting leading coefficient of the score is
\[
                -\gamma^3+(1+\gamma)^3=3\gamma^2+3\gamma+1>0 ,
\]
since \(\gamma\in\mathbb Q\). After multiplying by \(D^2\) the degree is exactly five with nonzero constant leading coefficient. There is no denominator factor. The substitution is an isomorphism on the localization \(D\ne0\); since the actual original complete intersection is geometrically integral, the resulting polynomial is irreducible in the generic field. This proves the **actual** extension degree, not just the degree of a necessary polynomial which might have unused branches.

If \(\lambda=0,\delta\ne0\), then \(\mu\ne0\) and \(a=-P/\delta\) is genuine quadratic in \(h\). Its leading contribution \(3h a^2\) gives degree exactly five, the other terms having smaller degree. The same integral complete-intersection argument gives irreducibility. If \(\lambda=\delta=0\), \(P=0\) fixes at most two \(h\), and the score fixes at most two \(a\) at each. The residual exceptional fibre in the \(\lambda\ne0\) case has just one \(h_0\); at fixed \((U,V,h)\) the score never leaves \(a\) free on a nonzero true level. Indeed when \(h=0\) it becomes the linear expression \(6UVa-3UV(U+V)-t\); if also \(UV=0\), there are no solutions. Hence the decoder has uniform multiplicity \(5+2=7\). The use of opposite/same physical signs is essential to the pole formula for \(\lambda\ne0\).

For the two tests of degree \(\le4\), the first excludes \(\lambda\ne0\); with \(\lambda=0\) the two scalar conditions are \(\alpha_a+\alpha_d=\alpha_b+\alpha_c\) and \(\alpha_a+\alpha_b=\alpha_c+\alpha_d\). These yield the claimed two repeated slopes and pay the true layer, not just an algebraic degree drop.

## 2. The shared-head menu has an original-weight fifth-power threshold

This bound is independent of any quadric. In the chosen genuine physical orientation, let \(m_t\) be the number of full source rows at exact \(t\) and \(T=\sum_t m_t^2\) the unrestricted original scalar moment (the ordered orientations have the same full mass). For a fixed genuine \((U,V)\), the allowed physical heads form a set \(A_{U,V}\) of size \(m_{U,V}\) with \(a,U-a,V-a\) all in their actual respective signed alphabets. The fourth root uses its own prescribed alphabet, of size \(n\). The two-variable score count \(r_{UV}(t)\) for this fibre is the convolution of the fixed cubic \(g_{UV}(a)=f(a)+f(U-a)+f(V-a)\) on \(A_{U,V}\), and \(f(d)\) on the true fourth-slot alphabet. \(g_{UV}\) has nonzero cubic leading coefficient \(-1\), uniformly.

Each of these two cubic images has fourth Fourier moment bounded by \(L\) times the squared size of its true alphabet. Indeed a fixed nonzero score difference is divisible by the physical difference; the latter is then a divisor, and evaluating one of the two variables gives a nonconstant quadratic. A zero score difference gives only bounded multiplicity by the cubic degree. This argument is uniform in \(U,V\) of physical height. Cauchy and \(\sum_{U,V}m_{U,V}=n^3\) now give
\[
                 \sum_{UV,t}r_{UV}(t)^2\ll L n^4 .
\]
For any menu of \(J\) two-gap vectors allowed to vary with actual exact \(t\), original positive weight retained is at most
\[
                 W\ll L\sqrt J\, n^2 \sqrt T.
\]
This is simply Cauchy on \(\sum_t m_t\sum_{(U,V)\in\mathcal J_t}r_{UV}(t)\), before introducing any prime, with no independence assumption on the overlapping gaps. For \(T\ge n^{5+\delta_0}\), it pays menus \(J\le n^{1+\delta_0-\eta}\) with fixed \(\eta>0\). The degree-five obstruction does not force such a menu by itself, and a menu chosen after seeing the missing mate is not an early menu.

The [companion symbolic regression](https://github.com/Su-long-ai/math/blob/673cb8de29d8d477394dd62bcbaa9ce9c197079c/experiments/check_support_shared_head_ordinary_quadric.py) verifies the true leading coefficient, denominator chart at both fixtures, genuine irreducible specialized quintics, and zero-\(h\) exceptional identities. One fixture is all-distinct square-top; the other has nonzero raw quadratic part and is already in the independently paid repeated branch. These are literal true positive raw roots with original signs restored, not generic model points substituted for physical roots.
