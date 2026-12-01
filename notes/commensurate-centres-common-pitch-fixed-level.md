# The degree-six fixed-level lift with common pitch and arbitrary residues

This extends the supported commensurate-centre fixed-level theorem to wide physical windows when each role occupies a supplied progression of common pitch, allowing independently chosen residues. It does not supply such a carrier for arbitrary data.

Fix a cubic \(P(x)=a x^3+b x^2+c x+e\), \(a\ne0\), signs \(\epsilon=(+,+,-,-)\), positive integers \(G,D\), and distinct positive centre multipliers \(r_i\). Let
\[
 x_i=G r_i+h_i+D t_i,\qquad |h_i|\ll D,\quad t_i\in\mathbf Z,\quad |t_i|\le H,\quad DH\le G,
\]
where \(h_i\) are supplied and may differ in every role (in particular they can be the representatives in \([0,D)\) of four arbitrary residues relative to their commensurate centres). Put \(R=\max r_i\). For every fixed actual level \(d=\sum_i\epsilon_i P(x_i)\) there are
\[
 O_{P,\eta}\bigl((1+R D H^2/G)\,(RH+D H^3/G)^{1+\eta}\bigr)       \tag{1}
\]
true records. At \(DH^2\ll G\), \(R=M^{o(1)}\), and \(H\ll n\), it gives \(O_{P,\eta}(M^\eta n)\). The **physical** window width \(DH\) can be as large as \(\sqrt{DG}\). With repeated \(r_i\) and \(d\ne0\) the same critical conclusion follows from the old repeated-linear-weight divisor lemma on each of the \(O(1+R D H^2/G)\) inherited first-moment values. No assumption of same residue across different banks is used.

Let \(N_i=Gr_i+h_i\) and \(D_0=\sum_i\epsilon_i P(N_i)\). If \(D\nmid d-D_0\) no solutions exist. After dividing by D, there is an exact integer identity
\[
 (d-D_0)/D=3aG^2 L(t)+3aGD\,Q(t)+C(t),
\]
where \(L=\sum_i\epsilon_i r_i^2 t_i\), \(Q=\sum_i\epsilon_i r_i t_i^2\), and
\[
 C(t)=\sum_i\epsilon_i\left[
  G(6ar_i h_i+2br_i)t_i
 +(3a h_i^2+2b h_i+c)t_i
 +D(3a h_i+b)t_i^2
 +aD^2t_i^3\right].
\]
For \(H\ge1\), \( |C(t)|\ll_P G R D H+D^2H^3\). Together with \(|Q|\ll R H^2\) and \(DH\le G\), this confines the true \(L=k\) to \(O_P(1+R D H^2/G)\) integer values. For each k, write \(A=(d-D_0)/D-3aG^2k\), \(q_0=\lfloor A/(3aGD)\rfloor\), and introduce the short integral coordinate \(z=Q-q_0\). The shifted level is
\[
 L=k,\quad Q-q_0=z,\quad C+3aGD z=A-3aGDq_0,
\]
and \(|z|\ll_P RH+D H^3/G\). The restricted top quadratic is nonzero and top cubic \(aD^2\sum_i\epsilon_i t_i^3|_{L=0}\) is absolutely irreducible by the four distinct multipliers, exactly as in [the unit-pitch proof](all-commensurate-centres-fixed-level-affine-degree-six.md). The degree-six lift and its explicit seven bounded projections to a noncylindrical degree-six hypersurface apply unchanged. The original integer box now has height \(O_P(RH+D H^3/G)\). Proposition 5.1 of Vermeulen gives (1). The lower-coefficient terms and arbitrary offsets never enter the geometric top tests.

All claimed bounds are uniform on the supplied pitch, within the stated conditions. The repeated-weight alternative applies because \(L=\sum_i\epsilon_i r_i^2(x_i-N_i)/D\) yields an exact repeated weight in physical coordinates on fixing k and the known centre term.
