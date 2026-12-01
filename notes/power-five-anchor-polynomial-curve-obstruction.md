# A power-sized genuine five-anchor obstruction for every fixed plane-curve degree

For each fixed \(D\ge1\) there is \(c_D>0\) and arbitrarily large \(M\) such that a single \(A\subset[1,M]\), \(|A|\asymp\sqrt M\), and **one set of five actual anchors** (an entire signed 2+2 block and one root in its partner block) admit \(\gg_D M^{c_D}\) distinct actual partners with equal cubic score, unequal cross resultants, distinct roots all separated by \(\gg_D M\), nonzero ordinary imbalance, and no equal cross ordinary or squared pair sum. No same-side triple of the eight has a cube score. Every nonzero real plane polynomial of degree at most D in the partner labels \((H,K)\) or \((H,\mathscr R)\) captures only \(O_D(1)\) of these partners. A subpower menu of curves of bounded degree cannot cover this public local fibre. This improves the logarithmic five-anchor obstruction, but is **not** a lower bound for the global eighth moment. The variable **mixed-sign** triple has an exact cube score, and the construction does not certify any subsequent all-signed-triple or affine-primitivity pruning.

## 1. A polynomial Pell family with genuinely growing label complexity

Use a direct Pell derivation of the geometry behind [Lehmer's polynomial families, surveyed by Rowland](https://cs.uwaterloo.ca/~erowland/papers/Known_families_of_integer_solutions_of_x%5E3%2By%5E3%2Bz%5E3%3Dn.pdf), which start with a Mahler solution. In \(\mathbb Z[t]\) put
\[
 q=3t^2,\quad \Delta=4q^3-1=108t^6-1,\quad B=12t^3,\quad U=2\Delta+1.
\]
Start with \(s_0=3t,d_0=18t^4-3t\). Iterate
\[
 s_{j+1}=U s_j+3B d_j-12q^2,\qquad
 d_{j+1}=B\Delta s_j+U d_j-6Bq^2 .
\]
The recurrence preserves \(3d_j^2=\Delta s_j^2-12q^2s_j+12q\), true initially by expansion. The equation is equivalent to
\[
  (\Delta s_j-6q^2)^2-3\Delta d_j^2=12q(1-q^3).
\]
The two updated coefficients result from multiplying the Pell element by \(U+B\sqrt{3\Delta}\), of norm 1 because \(U^2-3\Delta B^2=1\). Thus
\[
 x_j=(s_j+d_j)/2,\qquad y_j=(s_j-d_j)/2,\qquad z_j=1-qs_j
\]
satisfy \(x_j^3+y_j^3+z_j^3=1\): subtracting 1 from the cube sum factors as \(s_j(3d_j^2-\Delta s_j^2+12q^2s_j-12q)/4\). The halves are integer polynomials since \(s_j\equiv d_j\pmod2\) coefficientwise initially and at each update.

Positive leading coefficients in both update terms give
\[
 \deg s_j=6j+1,\quad\deg d_j=6j+4,\quad\deg z_j=6j+3 ,
\]
with \(s_j,d_j\) of positive lead and \(z_j\) of negative lead. Fix \(j\) so that \(m=6j+3>4D\), omitting j henceforth. For large positive t label the three actual positive roots \(X=x,Y=-y,Z=-z\) in roles \(+,-,-\); their exact defect is 1. Put
\[
 h_*=X-Y-Z=s+z,\qquad k_*=X^2-Y^2-Z^2=sd-z^2.
\]
Here \(\deg h_*=m,\deg k_*=2m\), and crucially
\[
 \deg(k_*+h_*^2)=\deg(s(d+s+2z))=2m-1 .
\]
Thus increased coordinate degrees do not merely reparametrize a fixed low-degree plane curve.

For nonzero \(P(H,K)\) of degree at most \(4D\), undo any fixed translations of H,K and then substitute \(K=V-H^2\). The invertible change yields a nonzero polynomial with degree in V at most \(4D<m\). After \(H=h_*,V=k_*+h_*^2\), distinct monomials \(H^aV^b\) have distinct leading degrees \(am+b(2m-1)\): equality first gives \(b\equiv b'\pmod m\), hence \(b=b'\) and \(a=a'\). Thus P does not vanish identically. For polynomials in \((H,\mathscr R)\), use the honest quartic identity \(12\mathscr R=H^4+3K^2-4H\ell\), with \(\ell\) the fixed cubic defect of this partner block. Substitution gives a nonzero polynomial in H,K of degree at most \(4D\): the largest \(\mathscr R\) degree gives the largest K degree, so no cancellation with lower terms is possible. All resulting univariate degrees are bounded only in D; any supplied nonzero plane curve therefore hits only \(O_D(1)\) parameter values, even for arbitrary real coefficients.

## 2. Five actual anchors and all public exclusions

Use the fixed roots \(2,5,13\) in positive roles and \(10,11\) in negative roles, and the block split \((2,5;10,11)\) versus \((13,X;Y,Z)\). The first defect is \(-2198\) and the second \(2198\), because \(2^3+5^3+13^3=2330,\ 10^3+11^3=2331,\ X^3-Y^3-Z^3=1\). Reverse one block's orientation to compare at the same nonzero signed level. The partner labels are \(H=h_*+13,K=k_*+13^2\).

For sufficiently large t all eight roots are positive and distinct: \(X-Y=s>0\), X,Y have degree \(m+1\), Z has degree m, and the anchors are fixed. The full ordinary difference is \(h_*+(2+5+13-10-11)=h_*-1\), nonconstant. Fixed positive pair sums \(7,15,18\) differ from the fixed negative pair sum 21. Other cross comparisons are of unequal degrees except \(X+a\) vs \(Y+b\) or \(Y+Z\) with fixed a,b; these differences are \(s+a-b\) and \(h_*+a\), both nonconstant. For squared pair sums, fixed positive values \(29,173,194\) differ from 221; the two equal-degree cases give \(sd+a^2-b^2\) and \(k_*+a^2\), both nonconstant. The partner resultant is \((13-Y)(13-Z)(X-Y)(X-Z)\), a product of nonconstant polynomials, so it cannot identically agree with the fixed block's resultant. Thus we can choose a fixed compact interval I of positive length at large t enforcing all exact comparisons and injectivity of \(h_*\). Its minimum nonzero root gap is positive and all sizes are bounded by constants depending only on D.

At \(t=0\), the variable signed polynomials equal \((x,y,z)=(0,0,1)\) for every j; physical variable residues are \(X=0,Y=0,Z=-1\). The union of all same-side three-root cube sums at these residues is \(\{133,2205,2322,2330,2331,999,1330\}\). None is a cube modulo 73 (residues \(60,15,59,67,68,50,16\)). Thus \(t\equiv0\bmod73\) in a 73-integral rational input handles all eight same-side triples, stronger than only a designated positive mark.

## 3. Common-denominator power count

Let Q tend to infinity through integers coprime to 73 and choose \(t=i/Q\in I,\ 73\mid i\), giving \(\gg_D Q\) parameters. All coordinate polynomials have integral coefficients and degree at most \(d_*=6j+4\), so the one common scale \(N=Q^{d_*}\) makes all roots integral without any least common multiple of separately moving denominators. Scale the anchors by N too. Put \(M=\lceil C_D N\rceil\) large enough for all roots. Equalities, nonzero comparisons and noncube residues persist: all same-side triple cube scores scale by a cube which is a 73-unit. The physical root gaps are \(\gg_D M\). Plane labels scale invertibly by \((H,K)\mapsto(NH,N^2K)\) or \((H,\mathscr R)\mapsto(NH,N^4\mathscr R)\), and distinctness follows from injectivity of \(h_*\). The union uses \(O_D(Q)\) roots before padding to \(n\asymp\sqrt M\), possible since \(d_*\ge4\). Any menu of these bounded-degree curves covering all partners must have \(\gg_D Q\gg_D M^{1/d_*}\) members. This does not prevent averaging away that anchor configuration, or separately deleting the cube score of the unexposed mixed-sign triple.
