# Adaptive two-resultant curves after five actual anchors

This is an absolute upper for marked off-diagonal collisions at the target scale, without a critical-density assumption. It does not claim that a generic resultant pair has one of these marks.

Let \(A\subset[1,M]\cap\mathbb Z\) have size \(n\), and let \(P\) be any fixed integral cubic. Consider an ordered scalar collision in eight distinct roots. Split it as two four-root blocks \((x,v;u,z)\) and \((y,w;r,s)\) with the same signed scalar score. Expose the **five actual roots** \(u,v,w,r,s\); \(x,y,z\) are unexposed. Put
\[
  R=(x-u)(x-z)(v-u)(v-z),\qquad
  R'=(y-r)(y-s)(w-r)(w-s).
\]
For each actual exposure, independently supply a list of at most \(J\) nonzero polynomials \(G(U,V)\in\mathbb Z[U,V]\) of bounded total degree and of polynomial-height coefficients, satisfying \(\deg_VG\le2\). Then the number of actual collisions satisfying **one** \(G(R,R')=0\) on its list is
\[
                       O_{P,\eta}(M^\eta (1+J)n^5)
\]
with constants also depending on the fixed degree and height exponents. The curves may depend on the five exposed roots. They need not be linear, have small numerical coefficients, be irreducible, or be the same at different exposures. The two block roles can be interchanged. A bounded-degree curve with larger degree in \(V\) also works if its constant in \(U\) passes the explicit resultant test below and either \(\deg_VG\le5\), \(\deg_UG\le3\), or it has a unique maximal-weight monomial.

## 1. Remove a genuinely small reducible anchor branch

The exact scalar equality is
\[
            P(x)-P(z)=C(y),\qquad C(Y)=P(Y)-W,\qquad
            W=P(u)-P(v)+P(r)+P(s)-P(w).
\]
If \(C\) is reducible over \(\mathbb Q\), it has a rational root \(\xi\) whose denominator divides the fixed leading coefficient and whose height is \(O_P(M)\). Fix \(u,v,r,s\). Then
\[
                  P(\xi)+P(w)=U_0=P(u)-P(v)+P(r)+P(s).
\]
Depress both cubic arguments integrally and multiply by the fixed common denominator. This yields \(X^3+Y^3+k(X+Y)=U_1\) for transformed integers, with \(U_1\) an affine function of \(U_0\) of nonzero slope and \(|U_1|\ll_P M^3\). If \(U_1\ne0\), \(X+Y\) divides it and determines \(XY\); there are divisor-many choices of \(w,\xi\) after the four anchors. If \(U_1=0\), the original value \(U_0\) is a fixed constant, so \(v,r,s\) determine at most three \(u\), and \(w\) may be chosen freely. Thus both cases supply \(O_{P,\eta}(M^\eta n^4)\) exposures. Choose \(y\) in at most \(n\) ways, and complete \(x,z\) by their exact nonzero binary difference in divisor-many ways. The zero binary difference, if \(P\) is not injective on its finite head, can be removed at the known absolute \(M^\eta n^5\) cost of same-score repeats; we work on the all-distinct-score branch below. This reducible cost is independent of \(J\).

## 2. A true gap divides a nonzero eliminant

Fix an exposure with \(C\) irreducible, and a candidate \(G\). As \(R\ne0\), divide \(G\) by its maximal power of \(U\); thereafter \(B(V)=G(0,V)\) is not the zero polynomial. Let \(h=x-z\ne0\), \(K=v-u\ne0\) and \(K'=(w-r)(w-s)\ne0\). Then
\[
   R=K h(z+h-u)(v-z),\qquad  R'=Q(y)=K'(y-r)(y-s).
\]
It follows directly that \(h\) divides \(C(y)\) and \(B(Q(y))\): the first difference has the integer factor \(h\), and the second is the reduction of \(G(R,R')=0\) modulo \(h\). Consequently \(h\) divides \(\operatorname{Res}_Y(C,B\circ Q)\).

This resultant is nonzero when \(\deg B\le2\). If the irreducible \(C(Y)\) divided \(B(Q(Y))\), then by the exact symmetry \(Q(r+s-Y)=Q(Y)\), so would the irreducible \(C(r+s-Y)\). The two cubics cannot be associates: the leading terms would make the factor \(-1\), and evaluating at the rational midpoint \((r+s)/2\) would force a rational root of \(C\). Their product therefore has degree six, whereas \(B(Q(Y))\) is nonzero and has degree at most four. The same conclusion for arbitrary degree holds whenever the indicated resultant is independently nonzero. All coefficients and the fixed-size Sylvester resultant have polynomial height. There are only \(O_\eta(M^\eta)\) possible signed gaps \(h\).

## 3. A finite intersection, including arbitrary bounded degree on the first block

For each fixed \(h\), let \(L(Z)=P(Z+h)-P(Z)\) and \(U(Z)=Kh(Z+h-u)(v-Z)\). The two remaining equations in \(y,z\) are
\[
         L(z)=C(y),\qquad G(U(z),Q(y))=0.
\]
The first defines an absolutely irreducible plane cubic: it is quadratic in \(z\) with nonzero constant leading coefficient, and its discriminant as a polynomial in \(y\) is a genuine cubic, hence not a square in \(\mathbb C(y)\).

Take \(y\) real tending to \(+\infty\) and either complex root \(z\) of \(L(z)=C(y)\). The leading coefficients of \(P,L,U,Q\) are nonzero, so \(U(z)\sim c_1 y^3,\ Q(y)\sim c_2 y^2\) for nonzero \(c_1,c_2\). In \(G(U(z),Q(y))\) a monomial \(U^iV^j\) has leading order \(y^{3i+2j}\). These weights are pairwise distinct for \(0\le j\le2\): equality requires \(j-j'\) divisible by three, and then both exponents agree. Thus the unique largest monomial cannot cancel and the second equation does not vanish identically on the cubic. This argument in fact only needs a unique largest-weight monomial. Bézout now gives \(O(1)\) possible pairs \((y,z)\), uniformly in the height of the coefficients, and \(x=z+h\) is determined. Summing the divisor-many \(h\)'s, the list, and the \(n^5\) genuine exposures proves the stated bound.


## 4. Larger curves: the only divisor obstruction and a birational threshold

The symmetry proof identifies the exact obstruction in §2. There is a cubic \(B_0(V)\in\mathbb Q[V]\), determined by the five actual anchors, defined by
\[
 B_0(Q(Y))=C(Y)C(r+s-Y).
\]
Existence follows because every polynomial invariant under reflection about \((r+s)/2\) is a polynomial in \(Q(Y)\); the displayed product has degree six. It is the minimal polynomial of \(Q(y_0)\) up to a nonzero scalar, for any root \(y_0\) of \(C\): no degree at most two can vanish there by §2. Thus for arbitrary \(B\) the gap resultant is nonzero **exactly when \(B_0\nmid B\)** in \(\mathbb Q[V]\).

One can independently loosen the weighted-leading condition in §3. Discard \(3\alpha(u+v)+2\beta=0\), where \(\alpha,\beta\) are the cubic and quadratic coefficients of \(P\). For this fixed cubic there are \(O_P(1)\) positive integer anchor pairs with the indicated sum. A fixed pair costs \(O(M^\eta n^4)\) in all collisions by the shifted sixth moment (its Fourier coefficient is bounded by the zero coefficient). Write \(E=\mathbb C(U(z),Q(y))\) in the function field \(K=\mathbb C(y,z)\) of \(L(z)=C(y)\). Since the two separate quadratic equations for \(y,z\) over \(E\) split in \(K\) by reflecting each root about its rational center, this is a Galois extension with group a subgroup of the two reflection flips.

In fact there is no nontrivial flip:
* Reflecting \(y\) alone changes \(C(y)\), since it is cubic and \(y\) is transcendental.
* Reflecting \(z\) alone changes \(L(z)\): \(U\) has center \((v+u-h)/2\), at which \(L'\) equals \(h(3\alpha(u+v)+2\beta)\ne0\).
* Reflecting both would equate \(C(y)-C(r+s-y)\), a genuine cubic in \(y\), with \(L(z)-L(v+u-h-z)\), a nonconstant affine function of \(z\). This would put \(z\) in \(\mathbb C(y)\), contrary to the nonsquare discriminant.

Therefore \(K=E\). The extension degrees \([K:\mathbb C(U(z))]=6\) and \([K:\mathbb C(Q(y))]=4\) follow by first projecting to \(z\) or \(y\), of respective degrees \(3,2\) by absolute irreducibility, and then applying their quadratic maps. Any nonzero polynomial relation on the image must therefore have degree at least six in \(V\) and at least four in \(U\). Thus §3 still gives a finite intersection if either degree falls below those limits, regardless of weighted-leading cancellations. Combined with the explicit \(B_0\nmid B\) test, this proves the announced broader adaptive curve bound, for example for \(\deg_VG=3,4,5\) whenever its \(U\)-constant part is not divisible by this one computable norm polynomial.

The resultant test is a real restriction for higher degree in the other block. For example with \(C(Y)=Y^3-2\) and \(Q(Y)=(Y-1)(Y-3)\), the product \(C(Y)C(4-Y)\) is invariant under \(Y\mapsto4-Y\), so it is a nonzero cubic in \(Q(Y)\) and has zero resultant with \(C\). Also \(U^2,V^3\) have the same largest weight. These are boundaries of this proof, not counterexamples to the higher-curve count. The argument extends the earlier [fixed resultant difference](crt-five-anchor-resultant-differences.md) cut and does not bound a generic pair unless it has a small such adaptive list.
