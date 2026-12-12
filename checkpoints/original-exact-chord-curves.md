# A fourth-scale bound on every nonvertical algebraic curve of genuine shift moments

**Status: proved upper for an extra exact reading and signed modular transfer; unrestricted moment open.** Let \(f(x)=a x^3+b x^2+c x+e\) be any fixed integral cubic, \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\). All words here are ordered, including repeats. Write
\[
 P,Q\in A^4,\qquad \sum_i f(P_i)=\sum_i f(Q_i),\qquad
 D_i=Q_i-P_i,\quad A_j=\sum_iD_i^j .
\]
For each fixed \(d\), **every** plane curve of degree at most \(d\) with no vertical component satisfies
\[
 \#\{(P,Q)\text{ as above}: F(A_1,A_3)=0\}
       \ll_{f,d,\epsilon}M^\epsilon n^4.                 \tag{1}
\]
The polynomial \(F\ne0\) may have arbitrary complex coefficients, fixed for the stock being counted, and need not be a graph. Vertical means \(A_1=\mathrm{constant}\), not \(A_3=\mathrm{constant}\). There is no claim of (1) for a vertical line. In particular every predeclared menu of \(J\) such curves costs \(M^{o(1)}Jn^4\). The bound is sharp at the origin by \(P=Q\).

This extends the [fixed-cube proof](https://github.com/Su-long-ai/math/blob/d482d502/notes/support-astra63-exact-cubic-shift-moment-fourth-scale.md) and the [polynomial graph calculation](https://github.com/Su-long-ai/math/blob/972a632f/notes/original-polynomial-shift-moment-receiver.md). Here a complementary-pair translation argument replaces a case analysis of discriminants. Put \(L=M^{o(1)}\), meaning an arbitrarily small fixed power with constants as in (1).

## Two complete chords, then a definite tail

The exact identity
\[
 Z_i=6aP_i+3aD_i+2b,\qquad
 12a(f(Q_i)-f(P_i))=D_i Z_i^2+3a^2D_i^3+(12ac-4b^2)D_i        \tag{2}
\]
shows that if two **complete chords** \((P_i,Q_i)\) are known and the other two shifts \(x,y\) have the same strict sign and are specified, there are only \(L\) completions. Indeed the last two midpoint labels obey a definite binary quadratic
\(x Z^2+y W^2=N\) of polynomial height. At zero this forces both labels to vanish. Otherwise \(xZ+W\sqrt{-xy}\) is an algebraic integer of nonzero norm \(xN\) in an imaginary quadratic field. Its principal ideal in the maximal order divides \((xN)\); there are at most \(\tau(|xN|)^2\) ideal divisors, by rational prime factorization even at ramified primes. A principal ideal has at most six generators up to equality here. Recovery of actual \(P_i,Q_i\) from labels and shifts is unique. This argument is uniform in the varying field.

At most two nonzero shifts already cost \(Ln^4\) without a curve. For two, choose the identical pairs (\(n^2\)) and one complete nonzero chord (\(n^2\)); the remaining score difference, if nonzero, specifies its raw difference up to divisors and then a quadratic. A zero score difference with nonzero shift has \(O_f(1)\) options by
\(a(X^2+XY+Y^2)+b(X+Y)+c=0\).
This also pays a single nonzero shift; all zero is diagonal.

With three or four nonzero shifts we can always leave two of the same strict sign for the tail, choosing from at most six pairs of indices. Denote the first and third shift sums on the two completed chords by \(s,B\); let \(z=x+y\ne0,\ k=x^3+y^3\ne0\). Given \(z,k\), the product \(xy=(z^3-k)/(3z)\) determines the tail shifts up to order. For fixed \(A_3\), simply use \(z\mid k=A_3-B\), then (2). This proves the horizontal case, uniformly in \(A_3\), before any restriction on curve coefficients.

For a line \(A_3+\lambda A_1=h\) with rational coefficients of polynomial height, the same proof uses
\[
 z(x^2-xy+y^2+\lambda)=h-B-\lambda s.
\]
If the right side is nonzero use integer divisors after clearing denominators. Otherwise \(x^2-xy+y^2=-\lambda\) has at most \(L\) solutions by the same definite norm argument, using \(z^2+3(x-y)^2=-4\lambda\). Thus a **list of \(J\) such lines chosen after seeing the two complete chords**, on the part where the specified tail has shifts of the same strict sign, also costs \(LJn^4\). In this adaptive claim the chords contain roots from both shores; this is not a list supplied by a single shore.

## Reduction of coefficients and generic decoding

Factor \(F\) over \(\mathbb C\) and take one irreducible component, still denoted \(F\), of degree \(m\le d\). If there are at most \(m^2\) distinct actual pairs \((A_1,A_3)\) on it, apply the horizontal bound. Otherwise every polynomial of degree at most \(m\) vanishing on the pairs is a scalar multiple of \(F\): two curves without a common component have at most \(m^2\) common points by Bézout. The evaluation matrix on the monomials of degree at most \(m\) has integer entries of size \(M^{O_d(1)}\), and its kernel has dimension one. Maximal minors therefore replace \(F\) up to scalar by an integer polynomial of height \(M^{O_d(1)}\). This finishes the possible coefficient issue for lines as well.

For the rest let \(m\ge2\). Once the two prefix chords are chosen, if \(F(s,B)\ne0\) then
\[
 z\mid F(s,B),
\]
since \(z\mid k\) and \(F(s+z,B+k)=0\). Each of the \(L\) possible \(z\)'s gives at most \(m\) possible \(k\)'s: \(F(s+z,\cdot)\) is not identically zero, since there is no vertical component. Apply (2). Thus, at a cost already bounded by (1), discard all words for which **any** allowed prefix has \(F(s,B)\ne0\).

## All allowable prefixes exceptional

* **Four nonzero shifts, split \(4+0\) or \(2+2\)** up to sign. Partition into two same-sign pairs. Both can serve as the prefix, so \(F(s,B)=F(z,k)=F(s+z,B+k)=0\). For each completed prefix, \(s\ne0\), and the curve and its translate by \((s,B)\) have no common component. Indeed equality up to scalar would mean equality by top degree, hence invariance under every integer multiple and then every complex multiple of this vector by polynomiality. The curve would contain a line, impossible by irreducibility and \(m\ge2\). By Bézout there are at most \(m^2\) possibilities for \((z,k)\). Use (2).

* **Four nonzero shifts, split \(3+1\)**. Fix the minority chord of shift \(u\) (\(n^2\) choices). Each majority shift \(h\) satisfies \(F(u+h,u^3+h^3)=0\), since the other two majority shifts form an allowed tail. This gives at most \(3m\) choices for each unless the curve is exactly \(Y=u^3+(X-u)^3\). In that case the full equation forces the sum of the three majority cubes to equal the cube of their sum, impossible for three nonzero numbers of the same sign. Otherwise fix one majority chord at cost \(O_d(n)\) and use (2) on the other two.

* **Three nonzero shifts**. The prefix consists of the zero shift and one nonzero shift \(s\). Unless the curve is \(Y=X^3\), the condition \(F(s,s^3)=0\) gives \(O_d(1)\) choices. Such prefixes cost \(O_d(n^2)\). On the difference set \(A-A\), of size at most \(n^2\), the tail equation
\[
 F(s+x+y,s^3+x^3+y^3)=0
\]
has \(O_d(n^2)\) ordered solutions by the grid zero bound for a nonzero bivariate polynomial. The polynomial is not identically zero: the inner map has Jacobian \(3(y^2-x^2)\not\equiv0\), or one can prescribe arbitrary complex \(z\ne0,k\) and solve for \(x,y\). Use (2). In the excluded curve \(Y=X^3\) the sum-of-three-cubes identity forces two nonzero shifts to be opposite. Choose the zero chord and the other nonzero chord (\(\le n^3\)); for the opposite pair \(t,-t\), (2) gives \(t(Z-W)(Z+W)=-12a\,C\) where \(C\) is the chosen nonzero chord's score difference. If \(C\ne0\), divisors finish. If \(C=0\), that chosen chord has \(O_f(1)\) possibilities, and one remaining complete chord (\(n^2\)) fixes \(t,Z\) with \(W=\pm Z\).

These are all sign and repeat cases, proving (1). A simpler adjacent estimate is that **every** fixed integer \(A_2\) costs \(Ln^4\) by the same two-chord decoder with a definite sum of two squares in place of the cubic divisor.

## Counting consequences and the same physical displacement

At polynomial height \(M=n^{O(1)}\), an excess \(T=T_8\ge n^{5+\delta}\) forces at least \(n^{1+\delta-o(1)}\) distinct true \(A_3\)'s. Any family of \(\le n^{1+\delta-\epsilon}\) bounded-degree nonvertical curves carries only a power-small proportion. In particular this holds for **all fixed pairings** of the two shores simultaneously by a finite union bound. The exact vertical problem has not been silently charged to (1).

Here is what can be supplied unconditionally on the modular side. Put
\[
 C(\theta,\alpha)=\sum_{x,y\in A} e\big(\theta(f(y)-f(x))+\alpha(y-x)^3\big),
 \quad K_d(\alpha)=\int_0^1 C(\theta,\alpha)^2 C(\theta+d,\alpha)^2\,d\theta .
\]
Here \(e(t)=\exp(2\pi i t)\). The function \(C\) is real by exchanging endpoints. Thus \(K_d(\alpha)\ge0\) for **every** real \(\alpha,d\); \(K_d(0)=H(d)=\int |F_A(\theta)|^4|F_A(\theta+d)|^4d\theta\), \(F_A=\sum_{u\in A}e(\theta f(u))\). The last two chords carry phase \(e(dv)\), \(v=\Delta f_3+\Delta f_4\), on the original true words. Orthogonality gives
\[
 \sum_{\substack{\text{true}\\p\mid A_3}} e(dv)
       =\frac1p\sum_{j\bmod p} K_d(j/p)\ \ge\ H(d)/p,\qquad
 0\le\int_0^1 K_d(\alpha)d\alpha\le Ln^4.                    \tag{3}
\]
The exact \(A_3=0\) term has absolute mass at most \(Ln^4\). More generally \(D^3\) can be replaced throughout (3) by \(D^3+\lambda D\) for a polynomial-height integer \(\lambda\), using the affine receiver. In depressed coordinates \(f(t)=t^3+\kappa t\) one has \((3xy+\kappa)(y-x)=f(y)-f(x)-(y-x)^3\). Thus \(A_3\equiv0\) is a genuine antisymmetric infinity mark on the original stock; it is **not** the old separate matched binary-score congruence.

The [guarded four-cycle argument](original-true-cube-all-vertex-unique-lifts.md) also applies verbatim with the native reading changed to
\[
 t(X)=(x_0-x_1)^3+(x_2-x_3)^3 .
\]
Indeed the change affects only the final partition of a fixed integer \(v\) into at most \(p\) bins. Orient the chords of \(X\) as \(x_0-x_1,x_2-x_3\) and those of \(Y\) as \(y_1-y_0,y_3-y_2\). Then \(t(X)-t(Y)=A_3\), and \(v=v(X)=v(Y)\) carries the old crossed phase, with the same two actual cycles and the same eight uniquely liftable vertices. As before use a specified \(L_0=n^{o(1)}\) and clip at \(4L_0\). For \(p\asymp n^{1+\sigma}\), \(0\le\sigma<\delta\), the normalized cost \(pLn^4\) of the integer self is negligible against \(T/L_0\) by (1). All remaining nonzero marks admit the earlier divisor pruning of improper words, uniformly in \(d\), on almost all primes. Thus at \(H(d)\ge T/L_0\) these same good primes have \(\gg H(d)/p\) signed real numerator on proper, nonzero, \(p\)-divisible cubic shift sums in the bounded guarded weights. This is **not** a simultaneous guarantee with the old native reading, nor an assertion about each separate tuple of short labels.

On either version, a preselected menu of \(\le n^{\delta-\sigma-\epsilon}\) admissible curves even **after seeing \(p\)** costs \(o(T/(pL_0))\), by (1) and the bounded weights. This is an obstruction to exact-value shortcuts on this modular stock, not a solution of the source-only parameter supply problem.

## Verification and next test

The [finite regression](../experiments/original_exact_chord_curves.py) checks the literal integer decoder, nonzero translated-curve intersections, degenerate sign cases and the nonnegative signed sampling identity. It runs also at dense fifth scale, not just on formal phase data. The next test is to control the nonzero multiples \(A_3=pj\) **in their actual signed bins**: each integer is inexpensive but the range of the quotient is not. An argument equating congruence with equality, or assuming the terminal two shifts before their two complete chords are known, would not prove the main bound.