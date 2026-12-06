# Repairing the real horizontal ratio axis for native higher-digit mixed modes

This extends [the complete true prime-power \(H,V\) jet operator](support-original-full-prime-power-jet.md) at the **same actual base measured prime**. The bare horizontal mixed Hessian degenerates on the real chart \(r/j+s/k=0\bmod p\). A private divisor of the literal \(V\) gives a generically nonzero *linear* determinant-pencil coefficient on this very axis. Except for \(O(p)\) target residues per eligible fixed source, a bounded choice of parameters still gives a nonsingular mixed Hessian. The result pays the **all-parameter failure locus**, not the failure locus for every one nominated old character, and supplies no scalar lower.

## 1. The actual ratio axis has one geometrically integral target surface

Keep the literal \(H,V\), corresponding local triple coordinates, prime \(p>3\), and true exact \(t\) of the preceding note. Work over the algebraic closure of the base field for the chart calculation; take \(t\) reduced only now. On the ratio axis write \(s=-\alpha r\), \(\alpha=k/j\). We retain a genuine source with
\[
          j k G\, f'(x)(x+2y)(x+y)(u+v)\ne0,\qquad \alpha^3\ne-1 .
\]
The two raw midpoint squares on the target are
\[
 \frac{4S/r-r^2-4\kappa}{3},\qquad
 \frac{4(S-t)/s-s^2-4\kappa}{3}.
\]
As functions in \(S\) over \(\overline{\mathbf F}_p(r)\) their two branch polynomials are distinct: equality would require
\( (r^3+4\kappa r)/4=t+(s^3+4\kappa s)/4\), whose cubic coefficient would give \(\alpha^3=-1\). Thus the two square classes are independent and their simultaneous cover is irreducible above the \((r,S)\)-plane. Removing all true unit failures leaves its open pieces; no absolute irreducibility of an arbitrary projected label set is asserted.

At \(s=-\alpha r\), away from the original horizontal zero axes and poles, \(H_{\mathbf x\mathbf y}\) has rank exactly two. Indeed the gradient map in the preceding note can be written in the coordinates \(c,A,D\), with \(B=c+1-A\), as \((c,A(A-1)/[B(B-1)],-D B(B-1))\). The \(A\)-derivative of its ratio is zero on the given axis and the other two differentials remain independent. Its right null direction in the literal right coordinates is
\[
  \dot r=j/A^2,\qquad \dot s=-k/B^2,\qquad
              \dot S=-D(2B-1)/(B(B-1)).
 \tag{1}
\]
The left null has the symmetric expression after exchanging the two shores.

## 2. A private true head divisor detects the linear coefficient

Use the genuine locus \(X=x\) for the upper target head; the upper tail is then \(Y=x-r\), so \(S=f(x)-f(x-r)\) and \(r\) is free. This is a simple transverse head divisor on the target axis at the generic point: away from \(r(2x-r)=0\) the derivative of the upper score in its head is nonzero. The other original \(H\) unit failures are proper on this curve: for example \(S\) is not identically \(G\), and \(H/D=c=(1+(r/j)^2)/(1-(r/j)^2)\) is not zero as a function. The individual (1) null projections onto the two true heads do not vanish identically there, as follows.

* In the right direction the differential of \(S=f(X)-f(X-r)\) gives
\[
 (f'(X)-f'(X-r))\dot X=\dot S-f'(X-r)\dot r .
\]
At \(r\to0\), \(A\to1,\ B\to1,\ B(B-1)\sim-r/j,\ D\to G\), so the last member has a nonzero pole with leading \(Gj/r\). In particular the right null is not annihilated by \(dX\).
* In the left direction after exchanging the two shores, \(A'=1-A,\ B'=1-B,\ D'=-D\). The corresponding \(\dot j\sim j/(r/j)\) and \(\dot G\sim G/(r/j)\). Thus
\[
   (f'(x)-f'(y))\dot x
     =\dot G-f'(y)\dot j
       \sim\frac{G-jf'(y)}{r/j}
       =\frac{j^2(x+2y)}{r/j},
\]
which is nonzero by the explicit source cutoff. This proves the left head projection is nonzero as well. The \(r\to0\) expansions are inside the function-field calculation, not required physical unit samples.

On the generic point of this actual head locus, the literal horizontal upper factor \(f(X)-f(x)\) vanishes simply, while its \(N,B\) cofactors remain nonzero: the denominator becomes \(-(Y-y)f'(x)\), and the upper \(N\) evaluated there has nonzero quadratic term \(j r^2\). No lower member cancels it. Indeed the lower cofactor \(N\) has leading term \(-j r^2\) as \(r\to\infty\). If its lower head score alias persisted identically, \(U\) would be constant algebraic over the source and \(V=U+\alpha r\); then \(f(U)-f(V)\) would have coefficient \(-\alpha^3\) in \(r^3\), contrary to the coefficient \(1\) of \(S-t\). The lower denominator has leading cubic \(UV(V-U)\); the actual lower quadratic yields
\[
          UV\sim-\frac{1/\alpha+\alpha^2}{3}\,r^2,\qquad V-U=\alpha r .
\]
This is nonzero when \(\alpha^3\ne-1\), independently of the chosen midpoint branch, and works also when \(t=0\bmod p\). The mixed log derivative of either whole-row vertical factor is identically zero, so it cannot cancel this horizontal private divisor. We restrict to the genuine vertical unit chart only after evaluating the mixed derivative; if some source has no target with all required vertical units on the axis, there is nothing to count there.

Consequently the mixed log derivative has at the head locus a genuine rank-one order-two pole proportional to \(dx\otimes dX\). The derivative at \(\lambda=0\) of
\[
                      \det[H_{\mathbf x\mathbf y}
                              +\lambda(\log V)_{\mathbf x\mathbf y}]
\]
is the contraction of \((\log V)_{\mathbf x\mathbf y}\) against the adjugate of \(H_{\mathbf x\mathbf y}\). On the rank-two axis this adjugate has just the two null directions found above. Its contraction retains the order-two coefficient, since both head projections are nonzero and the adjugate is nonzero and regular at the generic point. Thus the coefficient is not identically zero on the whole irreducible target axis for every eligible fixed source. This is a true derivative of the full checkerboard, not an identity for a stand-in head-only word.

## 3. Original weighted price and parameter quantifiers

The coefficient above has bounded algebraic degree in the raw target coordinates. Its zero set on the ratio axis, on the chart where these derivatives and the actual factors are defined, is a curve or thinner; an elementary bounded-degree finite-field point bound gives \(O(p)\) true raw residue tuples per eligible source. For example apply a generic finite projection of the affine curve and the degree-fibre bound for all sufficiently large primes, with the finitely many small primes incorporated in the constant. A true absolute two-raw-slot atom cap \(\epsilon\) charges \(O(p\epsilon)\) of target weight for this failure; a whole raw tuple is at most its two-slot atom. The conclusion can be used with variable true left weights and the **same** right roster normalizer.

On the retained ratio-chart pairs the determinant polynomial is nonzero, so it has at most three bad residue parameters \(\lambda\), just as off the ratio axis. The procedure using any four distinct allowed parameters, or averaging the actual bad mass \(O(1/p)\) over all parameters, is valid on this enlarged chart. It does not state that any particular \(\lambda\) is nonsingular on most ratio-chart pairs. The higher-digit operator applies only to the actual chosen parameter's nonsingular cells, retaining the original paired weights.

The extra source cutoffs \(f'(x)=0\) and \(x+2y=0\) are \(O(p)\) upper raw chord states, hence compatible with the same two-slot cap; all the other unit conditions are the same true chart as before. For the exceptional source ratios \(\alpha^3=-1\), at a true old \(p\mid t\) and unit scores each of the at most three options confines the two native curvature coordinates to a prescribed line, hence can be charged by the corresponding two-curvature cap. Alternatively on a typical polynomial-size fresh-prime bank these source primes are divisors of the actual integer \(j^3+k^3\). If that integer is exactly zero then \(k=-j\); at fixed nonzero \(t\), \(j\mid t\), and writing \(x=y+j,v=u+j\) gives the literal norm
\[
             3[(2y+j)^2+(2u+j)^2]=4t/j-2j^2-8\kappa .
\]
Gaussian divisor counting (or the zero case, which fixes both sums zero) leaves \(M^{o(1)}\) such source rows per \(t\). Pairing against the unrestricted true opposite shore has total cost \(M^{o(1)}n^4\). On the remaining exact stock the fresh \(\alpha^3=-1\) prime names are only divisor attachments, not a uniform claim at an adaptively chosen old divisor of \(t\). This exceptional-source price is separate from the \(O(p)\) true target curve count above.

[Regression](../experiments/support-original-full-prime-power-jet.js) includes six exact integer source types, 1,026 literal unit target residues on their ratio axes, 977 nonzero linear mixed-determinant coefficients, and 74 private-head anchor checks of both actual null directions. The field residue tests include primes both dividing and not dividing the actual \(t=368\); a field target in this regression is not asserted to be a real integral lift.
