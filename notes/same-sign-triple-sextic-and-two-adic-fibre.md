# Same-sign triple square–cubic levels: irreducible sextic and sharp singular lane

Let \(x,y,z\) be integers in a fixed-scale box of side \(O(M)\), all in the same sign **role**. They need not be positive except for the final support count. Put \(S=x+y+z,K=x^2+y^2+z^2,L=x^3+y^3+z^3+\kappa S\).

## 1. A uniform single-triple bound

For prescribed \(K,L,\kappa\in\mathbb Q\) there are \(O_\epsilon(M^{1/6+\epsilon})\) actual triples. The same holds for a fixed score L and arbitrary rational label \(\alpha S+\beta K=\gamma\), \(\beta\ne0\). Constants are uniform in every coefficient.

First fix K and put \(U=K-x^2-y^2,\ V=L-(x^3+\kappa x)-(y^3+\kappa y)\). Each actual solution has \(z^2=U,(U+\kappa)z=V\), hence
\[
 F(x,y)=V^2-U(U+\kappa)^2=0,\qquad
 F_6(X,Y)=(X^3+Y^3)^2+(X^2+Y^2)^3.
\]
Each (x,y) lifts to at most two z's, even if \(U+\kappa=0\). The directions \(F_6=0\) correspond bijectively to \(X^2+Y^2+Z^2=X^3+Y^3+Z^3=0\) in the projective plane. No coordinate vanishes, since the pure square and cube conditions are incompatible for two nonzero coordinates. The ratio \(X:Y\) recovers \(Z/Y\) by the quotient of its known nonzero third and second powers. Conversely the same construction from a root of \(F_6\) provides the point. At \(Z=1\), put \(s=X+Y\); then \(s^3+3s-2=0\) and \((X-Y)^2=-s^2-2\). The cubic is irreducible by the rational root test and the norm of \(-s^2-2\) is \(-6\): the norm of \(s^2+2\) is the product of \(u^3+3u-2\) at \(u=\pm i\sqrt2\). The square root therefore has degree two over the cubic field. The six distinct directions form one Galois orbit, so the top sextic is irreducible over \(\mathbb Q\).

A rational factorization of F would factor \(F_6\). If this rationally irreducible sextic factors geometrically, every rational point belongs to distinct conjugate components and there are only boundedly many by Bézout. Otherwise apply coefficient-uniform [Bombieri–Pila Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) to the sextic and the actual integer-coordinate box.

For the affine-square label choose \(\mu=\alpha/(2\beta)\) and formally shift every root \(t\mapsto t+\mu\). Then \(K'=K+2\mu S+3\mu^2=\gamma/\beta+3\mu^2\). With \(\kappa'=\kappa+3\mu^2\) the new score is \(L'=L+3\mu(K+2\mu S)+3(\mu^3+\kappa'\mu)\), also fixed. Apply elimination formally to the shifted variables but as a polynomial in the **original integer x,y**; the top part and initial lattice box are unchanged.

For the unrestricted eight-count, after exposing a true opposite chord and all three actual roots on one side of the remaining 3+3, a single supplied affine-square level for the unexposed same-role triple (arbitrarily dependent on those five exposed roots) cuts that marked sector to \(O_\epsilon(M^{1/6+\epsilon}n^5)\). This does not pay unselected fibres or imply the global eighth target.

## 2. Exact \(2\)-adic elimination of the intermediate singular family

For \(\kappa=0\), the singular points of the projective square–cubic intersection with nonzero K,L require all nonzero coordinates equal, by comparing gradients on the affine chart. There are no singularities at infinity: there the proportionality would again force all nonzero coordinates equal, contrary to the square equation. The possible finite singular score ratios are \(L^2/K^3=1/r\), \(r=1,2,3\). For positive triples, r=1 is impossible and r=3 forces equality by the respective endpoint comparisons between the \(\ell^2,\ell^3\) norms.

The intermediate case \(K^3=2L^2\), \(K,L\ne0\), has only permutations of \((t,t,0)\) over \(\mathbb Q\), \(t=L/K\). Indeed \(K=2t^2,L=2t^3\). Clear denominators and choose primitive integers. If t were even, reduction of the square equation modulo 4 would force all coordinates even. So t is odd. The square equation modulo 8 gives two odd roots x,y and \(4\mid z\); modulo 16 it gives \(x^2\equiv y^2\), i.e. \(x\equiv\pm y\pmod8\). The cubic equation gives \(x+y\equiv2t\not\equiv0\pmod8\), so the plus sign holds and \(x\equiv y\equiv t\pmod4\).

Write \(u=x-t,v=y-t,w=z\). They are multiples of four. If not all zero, put \(m=\min(\nu_2(u),\nu_2(v),\nu_2(w))\ge2\), with \(\nu_2(0)=\infty\). The square equation gives \(2t(u+v)=-(u^2+v^2+w^2)\), so \(\nu_2(u+v)\ge2m-1>m\). Thus u,v both attain m or neither. Combining the equations gives
\[
 3t(u^2+v^2-w^2)=-2(u^3+v^3+w^3).
\]
The left valuation is \(2m\) if w attains m (its scaled signed sum of squares is odd), otherwise \(2m+1\) (two scaled odd squares mod 4). The right valuation is at least \(3m+1\), a contradiction. Hence no all-positive actual triple has the intermediate singular ratio.

## 3. Sharp near-singular branch without an exposed square value

Let \(\nu_2(L)=1\) and \(\nu_2(K^3-2L^2)\ge B+2\), \(B\ge4\), where the true K need not be exposed. Two roots lie in \(t\bmod q\) and the third in \(0\bmod q\), where \(q=2^{\lfloor B/2\rfloor}\) and t is determined by L and B alone. The assumptions give \(\nu_2(K)=1\) and odd \(a=K/2,b=L/2\) with \(a^3\equiv b^2\bmod 2^{B-1}\). Cubing is invertible on the finite 2-group of odd residues, so a is fixed by b there. With \(t=b/a\bmod2^{B-1}\), \(K\equiv2t^2,L\equiv2t^3\bmod2^B\). The initial mod 8 and 16 deductions of section 2 still apply. If the deviation minimum m satisfied \(B>2m+1\), its same two tangent congruences would yield the same contradiction: their error terms retain both small valuations. Thus \(m\ge\lfloor B/2\rfloor\).

For actual \(A\subset[1,M]\), pin one root in whichever of the t and zero residue classes contains fewer actual supported endpoints. The remaining positive binary cube sum has only divisor-many lifts if nonzero, and none at zero. Including the bounded role choices gives \(O_\epsilon(M^\epsilon\min(|A\cap q\mathbb Z|,|A\cap(t+q\mathbb Z)|))\), hence \(O_\epsilon(M^\epsilon(1+M/q))\). If K is fixed additionally, a residue-affine change of two root coordinates into the plane sextic compresses its lattice box to \(O(1+M/q)\), giving \(O_\epsilon((1+M/q)^{1/6+\epsilon})\). The affine map is invertible over \(\mathbb Q\), so irreducibility is preserved.

The power of q cannot be raised uniformly: for \(m\ge2,\delta=2^m,t=\delta+3\), take positive \((t+\delta,t-\delta,2\delta)\). Here \(\nu_2(L)=1,\nu_2(K^3-2L^2)=2m+3\), since after division by eight the leading term of the latter difference in \(\delta\) is \(3t^4\delta^2\) and all higher terms have larger valuation. Thus \(B=2m+1,q=2^m\). The odd roots differ from t modulo \(2^{m+1}\).

## 4. Forced scaling for arbitrary scores

Let \(L\ne0\) and \(\nu_2(K^3-2L^2)\ge2\nu_2(L)+B,\ B\ge4\). Both terms in the difference must have equal valuations, so necessarily \(\nu_2(L)=3j+1,\nu_2(K)=2j+1\). A three-square sum divisible by 4 forces all three roots even; iterating proves \(2^j\mid x,y,z\). Divide roots by \(2^j\) to be in section 3. Thus the actual classes are \(0\) and \(2^j t\) modulo \(2^{j+\lfloor B/2\rfloor}\), now with j,t determined by L,B alone. The support and compressed-plane bounds hold with this modulus. This scaling comes from the actual observed score, not a premise about already clustered roots.
