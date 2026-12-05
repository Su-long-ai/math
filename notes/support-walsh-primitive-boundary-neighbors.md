# Primitive boundary slopes on the original prescribed-horizontal residue carrier

This is a second-bank geometric partial result for the [robust prescribed-\(H\) dichotomy](original-robust-walsh-prescribed-horizontal-dichotomy.md). It gives regular neighbor components, and often length-three path components, even when each surviving boundary line is everywhere singular. It does **not** give a power upper for arbitrary independent subsets of the residue surface, hence no second inverse sieve or main proof.

Work over a good prime field \(k=\mathbb F_q\). Let a degree \(D\), absolutely irreducible reduction \(S\colon F(J,K,G)=0\) of the actual roster carrier contain both full lines
\[
 \mathcal L_+:\ K=0,\ G=t,\qquad \mathcal L_-:\ J=0,\ G=0,\qquad t\ne0 .
\]
Here \(h\in k^\times\) is the **one preassigned** true horizontal residue. For unit sources \(E=(j,k_0,g)\), neighbors \(F'=(r,s,g')\) are on the literal open equation
\[
 (g-g')(j k_0-rs)=h(j-r)(k_0-s),\qquad
 j k_0rs(j-r)(k_0-s)\ne0.                                          \tag{1}
\]
This is a statement about actual residue triples, not random independent four roots inside a fixed row.

## 1. A primitive Newton segment supplies an open rational neighbor component

Expand the carrier at the **actual** first boundary,
\[
 F(J,K,G)=\sum_i (G-t)^{m_i} b_i(J,G)K^i,\qquad b_i(J,t)\ne0
 \ \text{as polynomials}.
\]
Zero coefficients are omitted. Suppose for a positive rational slope \(\theta=a/b\) in lowest terms, the minimum of \(m_i+i\theta\) is attained on a segment of horizontal length **exactly** \(b\); assume \(q\nmid b\). Thus this exposed segment contains just the two endpoints \(i_0,i_0+b\), and their vertical difference is \(a\). Slopes zero are deliberately not used. The hypothesis is compatible with several distinct physical slopes and with a singular whole boundary line.

For \(j k_0\ne0\), \(g\ne t\), the distinguished boundary neighbor is \(F'_0=(r_0,0,t)\), where
\[
                      r_0=j\bigl(1-(g-t)/h\bigr).
\]
Require \(r_0\ne0\) and both relevant \(b_i(r_0,t)\ne0\). The map \(r_0\) is nonconstant on \(S\), as on \(\mathcal L_+\) it equals \(j\); hence only \(O(D^{O(1)}q)\) residue sources are removed by these conditions, using the absolute integral surface and the two lines. Put \(T=g'-t\). In a neighborhood of \(F'_0\), solve (1) for \(r\) as the rational series
\[
 r(T,s)=j\,
 \frac{(g-t-T)k_0-h(k_0-s)}
      {(g-t-T)s-h(k_0-s)} .
\]
The denominator is a unit at \((T,s)=(0,0)\). For positive weight \(\theta\), the substitution \(r(T,s)\) into any \(b_i\) with nonzero constant \(b_i(r_0,t)\) preserves the successive lowest face; the added terms all have positive weight. In particular it preserves the asserted two monomials of the primitive edge, irrespective of singularities of \(S\) along \(\mathcal L_+\).

Over \(\overline{\mathbb F_q}\), put \(T=u^b,\ s=u^a Y\) and divide out the common initial power of \(u\). The initial equation for \(Y\ne0\) is \(c_0+c_1Y^b=0\) with \(c_0 c_1\ne0\). Its \(b\) simple roots lift uniquely by Hensel. Changing \(u\) by a \(b\)-th root of unity cycles their leading coefficients transitively because \((a,b)=1\). Thus there is a single **geometric branch** of this slope, with closed normalized point defined over \(k\), even if some/all of the leading coefficients of Puiseux expansions are not in \(k\). We use the orbit under inertia, not a claim that a binomial over \(k\) has a root. The algebraic component containing that branch is geometrically irreducible and \(k\)-defined by uniqueness. Its generic point is on the open chart: at the boundary \(r_0\ne0,j\), \(s=0\ne k_0\) and \(j k_0-r_0s\ne0\); the prescribed series has \(s\not\equiv0\). In particular this is not the spurious \(K=0\) set left by clearing denominators.

After solving for \(r(T,s)\), the component is birational to an absolutely irreducible plane curve of degree \(O(D)\). Its smooth normalization has genus \(O(D^2)\), hence at least \(q-O(D^2\sqrt q)\) \(k\)-points by the curve Weil bound. Removing points in bad charts, on the singular locus, and at infinity costs \(D^{O(1)}\) by Bézout. This gives \(\gg q\) genuinely open neighbors for each admitted residue source if \(q\) exceeds a fixed power of \(D\). The same proof can use the exchanged boundary.

Smoother special case: if \(S\) is generically smooth along \(\mathcal L_+\), the marked fiber is smooth at its generic distinguished boundary point because the restriction of \(H(E,\cdot)\) to the line is \((g-t)j/(j-r)\), of nonzero derivative there. Its uniquely incident component gives the same conclusion without any Newton edge hypothesis. The preceding primitive argument is stronger where the whole line is singular.

## 2. A genuinely open three-path for two independent residue sources

Suppose the same primitive segment has numerator \(a=1\), and let \(\ell(r_0)\) be the leading **\(T/s^b\)** coefficient on that branch. It is the nonzero negative ratio of the endpoint coefficients, with the endpoint of smaller \(K\)-degree in the denominator: this follows by keeping the two leading terms. Assume \(\ell\) is nonconstant. Take two genuine residue sources \(E_1,E_2\) avoiding the preceding exceptions and also with distinct \(r_{01},r_{02}\) and distinct \(\ell(r_{01}),\ell(r_{02})\). These extra exceptions themselves have only \(O(D^{O(1)}q)\) partners per fixed residue source.

Consider the product of the two selected, geometrically integral neighbor curves \(\mathcal C_1,\mathcal C_2\) from §1, with generic intermediate nodes \(U_1,U_2\). Their normalizations have \(k\)-rational smooth boundary points, and \(K_1,K_2\) are local uniformizers there since \(a=1\). Impose the genuine middle edge equation (1) on \(U_1,U_2\). The linear term at the paired boundary point is
\[
                   -h(r_{01}-r_{02})(K_1-K_2),
\]
since each \(G_i-t\) and each \(P_i=J_i K_i\) vanish there. Hence the middle equation yields a smooth \(k\)-rational branch, with each \(K_i\) varying and \(K_1/K_2\to1\). It cannot have the bad identity \(K_1=K_2\): at equal nonzero \(K\) the middle numerator would be
\[
 (G_1-G_2)K(J_1-J_2)
   =(\ell(r_{01})-\ell(r_{02}))(r_{01}-r_{02})\,K^{b+1}
          +\text{higher order},
\]
nonzero. All other middle units are good on the generic branch by \(r_{01}\ne r_{02}\) and the nonzero initial values (the equation itself then forces \(P_1-P_2\ne0\)). Each projection to the two selected outer curves is dominant, so none of their generic open conditions is lost. Thus the two sources have at least \(q-O(D^{O(1)}\sqrt q)\) genuine open length-three residue paths along one absolutely irreducible component, by the same curve normalization and point count. The degree of the component and all omitted zero-dimensional cuts is \(D^{O(1)}\) by fixed-ambient Bézout. This is a **lower** for path count, not its exact leading coefficient: additional components or higher-dimensional fibers at exceptional endpoint pairs are not excluded.

## 3. What this does and does not buy in the Walsh argument

For **all** unit sources on \(S\), the open neighbor degree is \(O(Dq)\). The section \(H=h\) is a cubic equation not identically zero on \(S\): if \(g\ne t\) restrict to \(\mathcal L_+\), and if \(g=t\ne0\) restrict to \(\mathcal L_-\), where \(H=g k_0/(k_0-s)\) is nonconstant. Thus the preceding lower on almost all sources implies that if the same actual residue support misses only sufficiently few \(O(q^2/D)\) nodes of the **full** unit \(S(\mathbb F_q)\), it contains \(\gg q^3\) actual open residue edges. For growing \(D\), use the polynomial-in-degree [Cafure–Matera hypersurface estimate](https://arxiv.org/abs/math/0405302), or the ordinary Lang–Weil theorem for bounded \(D\), so the full surface has \(\asymp q^2\) unit nodes. If each of those occupied nodes further carries at least \(U/(Lq^2)\) of the *actual* original row mass, lifting gives \(\gg U^2/(L^2q)\) original marked pairs. This extra occupancy is **not** supplied by the near-full **integer row** carrier. It must not be inferred by confusing the two meanings of near-full.

One possible quantitative next target is a full spectral/cycle assertion. If the same open symmetric graph has \(N=q^2+O_D(q^{3/2})\), edge count \(q^3+O_D(q^{5/2})\), and \(\operatorname{Tr}A^6=q^6+O_D(q^{11/2})\), then the top eigenvalue is \(q+O_D(q^{1/2})\) and the rest are \(O_D(q^{11/12})\), by the constant Rayleigh quotient and the sixth trace. The top eigenvector is within \(O_D(q^{-1/4})\) of the unit constant vector. These suffice for the support bound \(\ll_D q^{2-1/12}\) on any independent set, giving the required power second sieve. A generic single geometrically integral length-three path fiber and adequate bad-endpoint dimensions would certify the sixth-trace input by taking its self-fiber product. The **one rational path component** of §2 does not give that: both additional top-dimensional components and bad-endpoint dimensions have to be controlled. In particular the elementary fact that the original graph is rank-metric null incidence,
\[
                        \det\left(
  \begin{pmatrix}G&J\\hK&JK\end{pmatrix}
  -\begin{pmatrix}G'&J'\\hK'&J'K'\end{pmatrix}\right)=0 ,
\]
does not itself bound independence below \(q^2\). Rank-metric maximum-distance sets in the ambient space can have \(q^2\) points. No arbitrary-subset expansion has been established here.

[Finite regression](../experiments/support-walsh-primitive-boundary-neighbors.js) uses the geometric example \(F=G^2(G-t)^2+JKG(G-t)+J^3K^3\), which has singular full lines and slopes \(1,1/2\) at **both** boundaries. It is absolutely irreducible: with \(P=JK\) the monic cubic in \(P\) has no polynomial root in \(G\), by dominance of degrees \(3d,d+2,4\); localize at \(J\ne0\), then remove no \(J\)-factor. The tested face at slope one gives \(T/s=-r_0/t\); at slope one-half it gives \(Y^2=-t/r_0^2\), nonrational at many test primes despite the unique geometric branch. The script checks the true cleared horizontal equation, its local primitive coefficients, actual finite residue degrees and all sampled three-walk counts. These are finite-field geometric examples, not synthetic integer sets claimed to support original scalar excess.
