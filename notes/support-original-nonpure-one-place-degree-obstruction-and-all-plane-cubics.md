# The actual nonpure one-place obstruction, independent of curve degree

**Unrestricted scalar eighth OPEN.** Put \(g(X)=X^3+\kappa X\) in the integral depressed coordinates of a fixed cubic; the usual fixed translation/dilation of coordinates only changes the palettes and a fixed overall score scale. One crossed shore fixes an exact integer score \(C\) with at most \(n^4\) choices of physical row. After naming one physical head \(x\) of the other shore, put the remaining three roots in their signed true palettes. They satisfy
\[
       g(X)+g(Y)+g(Z)=S=g(x)-C .
\]
The level \(C=0\) costs \(Ln^4\) globally by binary signed scores and squaring. Here \(n=|A|,\ L=M^{o(1)}\). The [previous anchored rational-curve theorem](original-bounded-rational-curves-on-anchored-three-cubes.md) prices any bounded-degree menu with two geometric places at infinity also for nonpure \(g\); its one-place twist descent was for the pure cubic. Here no menus are assumed:

* For **any** fixed integral \(\kappa\), all true triples on geometrically rational, rationally defined curves with a single geometric place at infinity and degree **not divisible by three**, in union over all such curves and all degrees, have total original price \(Ln^5\).
* The degree-three curves of this type are also paid; their genuinely noncancelling triples, over **all** levels, lie in a single \(O_\kappa(Ln)\) set. Thus for \(\kappa\ne0\) the first possible untreated degree in this one-place locus is six. Non-rationally defined components through isolated real records and arbitrary positive-genus curves are not included.

**Genuine degree obstruction.** The unique point above infinity of the normalization is rational by Galois invariance. Hence the smooth projective normalization is \(\mathbb P^1_\mathbb Q\), and three polynomial coordinates \(X,Y,Z\in\mathbb Q[T]\) have maximum degree \(d\) equal to the embedded curve degree: the birational map has one pole location and hyperplane pullback of degree \(d\). This uses no upper bound on the coefficients or \(d\). The leading point on the hyperplane at infinity is a rational point on \(X_\infty^3+Y_\infty^3+Z_\infty^3=0\). Fermat's theorem for exponent three forces one coordinate to vanish, and after permutation the other two are nonzero opposites. Thus \(X,Y\) have degree \(d\), \(H=X+Y\) has lower degree, and \(\deg Z<d\). If \(H\equiv0\), then \(Z\) is constant and \(g(Z)=S\). Otherwise put \(e=\deg H\ge0\). The identity
\[
        3H(X-Y)^2=4(S-g(Z))-H^3-4\kappa H
\]
forces \(Z\) to be nonconstant of degree \(f\) and \(2d+e=3f\): the left degree is \(2d+e\), strictly higher than all the terms on the right except the possible \(3f\). In particular \(e\equiv d\pmod 3\). If \(g(V)-S\) is irreducible over \(\mathbb Q\), every irreducible factor \(h(T)\) of \(H\) has degree divisible by three, since \(Z\bmod h\) is a root of that cubic in \(\mathbb Q[T]/h\). Hence \(3\mid e\), also valid for constant \(H\). This proves \(3\mid d\). Equivalently every hit with \(3\nmid d\) gives a rational hence integral root \(v\) of the monic \(g(V)-S\). For fixed nonzero \(C\), \(g(x)-g(v)=C\) allows \(L\) ordered integer pairs even without a palette condition on \(v\), by the nonzero divisor \(x-v\) and a fixed quadratic in one root. At each of these \(L\) heads the unrestricted remaining triples have \(Ln\) possibilities by one physical coordinate and a binary score (when the last binary score is zero there are boundedly many choices of the exposed coordinate and \(O(n)\) pairs). Multiplying by \(n^4\) prices the whole union, without a degree-dependent loss.

**Degree three and the constant-\(H\) case.** If \(d=3\) and \(H\not\equiv0\), the degree equation and \(f\le2\) force \(e=0,\ f=2\). More generally a nonzero constant \(H=c\) already puts the curve in a plane, so its irreducible image degree is at most three. A true nonconstant parametrization with constant \(H\) satisfies
\[
        3c(X-Y)^2=4(S-2g(c/2)-g(Z)).
\]
If the cubic on the right has three distinct roots, the double cover of the \(Z\)-line has genus one, and a nonconstant rational parametrization is impossible by Riemann–Hurwitz. Otherwise it has a repeated root \(r\) with \(g'(r)=0,\ S-2g(c/2)=g(r)\). A repeated root of this rational cubic is rational (a nonrational repeated root would force a second conjugate repeated root). There are at most two such \(r\), depending only on \(g\); outside the pure case this even requires \(\kappa=-3r^2\). For the actual integral triple this gives
\[
          3(X+Y)(X-Y)^2=4(g(r)-g(Z)).
\]
At each of \(n\) palette choices for \(Z\), a nonzero right side of polynomial height has \(L\) divisors after clearing fixed denominators. Both the sum and difference and hence the true pair \(X,Y\) have \(L\) choices. If the right side is zero then \(Z\) has boundedly many choices and \(X=\pm Y\) contributes \(O(n)\) triples overall. Thus there are \(Ln\) triples across all \(c,S\) on this branch for \(c\ne0\); fixing one such triple, five other roots at a prescribed signed score have \(Ln^3\) possibilities (choose three then a binary score, with zero residual treated by counting those three at their prescribed score). This gives the sharper global \(Ln^4\) for \(c\ne0\). The \(H=0\) branch was already covered by the true head divisor price.

**Real nonpure check.** Take \(g(t)=t^3-3t,\ c=-12,\ r=1\). The rational curve \(Z=9t^2-2,\ X-Y=t(Z-1),\ X+Y=-12\) has degree three and \(S=-398\), as follows by substituting into the displayed identity. It is birational since \(t=(X-Y)/(Z-1)\) generically. At \(t=2\) the three genuine signed coordinates are \((27,-39,34)\). All eight physical endpoints are distinct in the exact record
\[
       g(2)+g(13)-g(4)-g(12)
         =g(3)-g(27)+g(39)-g(34)=416.
\]
Thus the extra degree-three price is not merely exclusion of an empty nonpure case. A degree-six survivor without a rational root would need \(e=3,f=5\) and \(H\) irreducible cubic with a root field isomorphic to that of \(g(V)-S\); no contradiction for this case is asserted.
