# A genuine fixed native score shift permits relative C01 rank, without an absolute-H tag

This is a conditional geometric successor to the [coherent-source scope audit](support-c01-fixed-H-coherent-switch-audit.md). It replaces the two absolute voltages by their **relative** difference once an actual native score shift is already kept in the operator. It is not a claim that the originally untagged fourth trace has that shift tag, nor that the critical locus is paid.

Let \(f(X)=X^3+\kappa X\) over a sufficiently large good prime field. Fix the common **native source** pair-score plane \(C\) and the actual native score shift \(\tau\), so that the target lies in the native fixed plane \(D=C+\tau\). The target's two binary pairs obey
\[
 f(A)+f(W)=D,\qquad f(V)+f(B)=D.                                 \tag{1}
\]
Thus its residue variety is \(\mathscr E_D\times\mathscr E_D\), where \(\mathscr E_D:f(X)+f(Y)=D\), of dimension two rather than the full conditional-record threefold.

Take two fixed genuine native source records \(r,r'\) in plane \(C\), with different ordered natural potentials and nonidentical full chord values. Let
\[
 R(d)=\frac{(A_d-A_r)(B_d-B_r)}{(A_d-A_{r'})(B_d-B_{r'})},
 \qquad J(d)=H(r,d)-H(r',d).
\]
Here \(H\) is the *native graph voltage* and \(A_d,B_d\) are the actual positive/negative pair derivative potentials, not the B09 quotient. Then the relative map \((J,R)\) has generic rank two on (1) when \(\mathscr E_D\) is smooth.

## 1. Relative pole and independent pair fibres

Choose a first physical source chord \((m,j)\) that differs between the records, otherwise use the second. Here \(m\) is midpoint, \(j\ne0\) gap. On the target divisor \(A-V=j\), write \(V=A-j\) and let \(A\) vary. Its field is generated over \(\bar k(A)\) by \(W,B\) with
\[
 f(W)=D-f(A),\qquad f(B)=D-f(A-j).                              \tag{2}
\]
Each is an irreducible cubic extension because the smooth plane cubic \(\mathscr E_D\) is absolutely irreducible. The branch supports of these two projections in the \(A\)-line are translates by \(j\). They are nonempty finite sets of bounded size: at infinity there are three unramified simple slopes, while Riemann–Hurwitz for the genus-one cubic projection of degree three gives nonzero ramification (total six) in the affine line. This cover is tame in characteristic \(>3\). A nonzero translate of a nonempty set of size at most six cannot fix it for prime characteristic \(>6\). Thus the two cubic extensions have different branch supports. If the second cubic in (2) became reducible over the first extension, it would have a root there; that root generates a cubic extension of the base, hence equal to the first and with the second branch support, impossible. Their compositum has degree 9. In particular the target divisor is irreducible and has all nine independent infinity slopes
\[
 W/A\to\rho,\quad B/(A-j)\to\sigma,\qquad\rho^3=\sigma^3=-1.
\]
At infinity this also follows directly by the simple-root Hensel expansions. The other target gap is not identically a constant on this divisor, since there are branches with \(\rho\ne\sigma\).

If the source first gaps \(j,j'\) differ, \(J\) has a simple pole on this divisor from only the first source. If the gap is shared but the midpoints differ, the difference of the exact residues, up to the nonzero common constant, is
\((m-u)^2(m+u)-(m'-u)^2(m'+u)\), not identically zero (its quadratic coefficient distinguishes the midpoints). The other-port denominator is generically nonzero there. Thus \(J\) has a genuine pole whenever that whole source chord differs. If it is identical use the second chord instead. Fully identical source records are an already separate case.

## 2. Native ratio on the pole divisor

The leading pair potentials on the nine branches are \(3(1+\rho^2)A^2\) and \(3(1+\sigma^2)A^2\), both nonzero (the constant derivative contribution from \(\kappa\) is irrelevant). Hence if \(R\) were constant on (2), comparison at infinity would make it \(1\), forcing an affine relation
\[
   c_1 A_d+c_2 B_d+c_0=0 .
\]
Independently vary \(\rho,\sigma\) in the leading coefficient. At fixed \(\sigma\), the three distinct \(\rho^2\) force \(c_1=0\); then \(c_2=c_0=0\). This contradicts distinct ordered source potentials. The pole valuation is therefore trivial on the transcendental residue of \(R\), while it has nonzero value on \(J\); their algebraic independence follows. Since all degrees are bounded, outside finitely many small characteristics this is also true differential rank two. Over the resulting rank-open subset, isolated Bézout gives bounded relative fibres.

This proof does **not** assert that every fixed \((J_*,R_*)\) avoids critical positive-dimensional components. It is a generic relative map theorem after the actual score-shift plane restriction. It is stronger than deriving “relative rank” by forgetting one of the separate absolute voltages in a three-dimensional target: the second actual score equation in (1) is indispensable.

## 3. Where the tag and cutoff can legally appear

A singular \(\mathscr E_D\) can occur for only a fixed finite list of \(D\)'s (sums of finite critical values of \(f\)); the points at infinity are already smooth. On the root-scale, globally raw- and score-clean one-prime carrier, for each such \(D\) there are \(O(n)\) possible actual binary pairs, and over all exact native \(h\) there are at most \(O(n^2)\) actual records in that plane. Each such record has at most \(D_0n^2\) possible partners at its own exact \(h\). Summing over the actual \(q\)-bank gives \(n^{5+o(1)}\); an independent already-existing prime mark attaches only subpower times on a nonzero transverse carry. Thus this finite plane exception can be removed on the original positive data.

If a real native operator already uses \(N_{\tau,c}\) and keeps \(\tau\) before its squared norm, its fixed-\(\tau\) matrix has orthogonal score-plane blocks \(C\to D=C+\tau\), so (1) is a genuine held coordinate at no additional Fourier cost. The relative voltage is then the one actually occurring after the additive voltage average. In contrast, for the untagged Schatten trace with an additive **score** Fourier phase \(e_q(\gamma(C_d-C_r))\), \(\gamma\) is a diagonal source/target gauge. Its four-edge product cancels with no per-edge frozen \(\tau\); this proof cannot use (1) in that trace by casually reintroducing the tag. Likewise this theorem concerns actual native record vertices and the actual \(w\); on the other orientation's coherent old graph the transported \(w\) is an endpoint gauge as shown in the scope audit.

To close even the already-\(\tau\)-tagged route one still needs to price the rank-critical target triples or prove uniform fibres there, preserve the old weights through the operator decomposition, and compare the resulting true norm to the original scalar lower. No unrestricted scalar closure is claimed.
