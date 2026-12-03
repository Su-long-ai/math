# Absolute-start dispersion and the finite-field-only broad companion model

Status: same-original-weight implications for CP94-A, plus a genuine one-native-field obstruction to obtaining short absolute voltage menus from those equations alone. The finite-field model does **not** provide the missing literal integer score lifts.

## 1. What the actual weights do and do not imply

At fixed real score translation and fixed genuine two-port derivatives in [8961821b](https://github.com/Su-long-ai/math/commit/8961821b), every pair of starting voltages \((z_1,z_2)\) has bounded physical multiplicity on the actual clean singleton strip. This implies the following direct consequence for any original nonnegative edge weights \(w_e\), on any retained actual edge subset \(E\):
\[
 \sum_{\boldsymbol z}\left(\sum_{e\in E:\,Z(e)=\boldsymbol z}w_e\right)^2
 \ll \sum_{e\in E}w_e^2 .
\]
This is Cauchy inside the genuine bounded fibres. In particular a predetermined paired menu of size \(J\) catches at most \(O(J)\) edges and at most \(O(J\max_e w_e)\) original mass. When the original total mass of the fibre is \(K^{1-o(1)}\max_e w_e\), near-full mass is incompatible with any paired menu of size \(K^{1-\sigma}\). Separate coordinate menus \(J_1,J_2\) must at least satisfy \(J_1J_2\ge K^{1-o(1)}\) for near-full mass. No individual marginal collision bound follows just from the joint cap: a distribution can lie in a union of one horizontal and one vertical line.

For an independently proved one-absolute-coordinate bounded-fibre chart, the same Cauchy proof gives \(\sum_z(\sum_{e:z_i=z}w_e)^2\ll\sum_e w_e^2\) for that coordinate, with **unchanged original weights**. It rules out a large short menu on that chart rather than generating a concentration. Such a conclusion should be kept separate from the multiplicative exceptional values of the one-anchor theorem.

A compatible weighted side alternative is available if **many exact score directions** supply companion-complete heavy edges. A bounded prescribed set of phase-derivative exceptions of the form \(m_i\in C_0\) or \(m_j=m_i^2\) can then be handled without changing the marks. The first condition means \(\nu_i(t)/\nu_i(s)\in C_0\); group the actual edges by the start value and the fixed finite choice of partner ratio. The second means that \(g=\nu_j/\nu_i^2\) has the same value on both endpoints, giving an actual common bucket. If exceptional edges have \(K^{2-o(1)}\) physical mass on a dyadically comparable original scale, some such bucket pair has \(K^{2-o(1)}\) edges: a bucket with fewer than \(T\) vertices on either side contributes at most \(O(TK)\) edges summed over the corresponding disjoint partner buckets; take \(T\) a sufficiently smaller subpower fraction of \(K\) and then there are only subpower many heavy buckets. This is not licensed for just one score direction or for arbitrary later reweighting onto a small exceptional set.

More strongly, [the full companion energy bound](support-native-full-companion-derivative-energy.md) proves a power-saving directional average on the genuinely same-record full derivative even without this exceptional split. Neither argument adds a second Fourier character or identifies the independent polarized CP20 roles with one record.

## 2. Exact Jacobian witness for genuine broad modular fibres

Work over one native \(\mathbf F_q\), \(q>3\), initially with \(\kappa=0\). Use the actual formulas and actual same-source distinct-chord roles of 8961821b, with \(x=1,y_1=2,y_2=3\). For the two actual modular target active triples \((a,v_1,v_2)\), \((a',v_1',v_2')\), define the derivative map in six variables
\[
 D=\bigl(C'-C,\ z_1'-z_1,\ z_2'-z_2,\
             \nu_1'/\nu_1,\ \nu_2'/\nu_2\bigr),
 \qquad C=P(v_1)+P(v_2).
\]
On the live chart all group ratios are units. Appending **any** of the following gives a square Jacobian of rank six at one common rational witness:
- either starting absolute voltage \(z_i\);
- the starting native score \(C\);
- any of the six actual active-root coordinate values;
- either omitted companion's score \(C-P(a)\) or \(C'-P(a')\).

The witness target triples are \((11,4,5),(13,6,7)\). The [exact rational Jacobian regression](../experiments/check_native_companion_broad_start_jacobian.py) checks all eleven nonzero determinants using the actual rational formulas. Logarithmic differential of the multiplicative coordinates is only a unit scaling of a Jacobian row, not a changed label. These simultaneous rank statements also hold at suitable rational witnesses for every fixed depressed coefficient \(\kappa\): scaling **all** witness roots by \(s\) relates the formulas to coefficient \(\kappa/s^2\), multiplies score/voltage by \(s^3\) and raw coordinates by \(s\), and leaves the multiplicative phase unchanged. Choose an integer \(s\) sufficiently large that the nonzero determinants at \(\kappa=0\) remain nonzero at \(\kappa/s^2\). Thus for each fixed \(\kappa\), all sufficiently large good primes admit the same nonempty open rank chart.

## 3. A fully root-private genuine q-field family with both absolute starts broad

For such primes choose actual modular leaves \( (a,v_1,v_2,w)\) obeying
\[
 P(v_1)+P(v_2)=P(a)+P(w),
\]
the original native zero-level equality after reduction. Cauchy over the \(q\) scores gives at least \(q^3\) ordered equality quadruples. Since each active triple has at most three companions, these yield \(\gg q^3\) active triples; choose one actual companion per triple. By taking two copies, there are \(\gg q^6\) ordered genuine native comparisons.

Keep the common rank-open subset from §2 and the live native charts, \(C'-C\ne0\), and all actual raw/score signed distinctions among the two leaves and fixed center. The excluded locus in active variables is a bounded-degree union of proper polynomial zero sets, so costs \(O(q^5)\) on this six-variable comparison set. For collisions involving an omitted companion, its **score** is the polynomial \(C-P(a)\) or \(C'-P(a')\); any signed raw repetition implies a corresponding signed score repetition, and the displayed polyomial is not identically another distinct coordinate score. Thus these exclusions also have the stated bound. The pure inert case is particularly immediate, since a companion score has a unique modular cube-root lift. Nonpure still only costs a bounded multiplicity.

There are at most \(q^5\) values of \(D\), so pigeonhole a real modular derivative value with \(\gg q\) ordered pairs. For each appended observable in §2, every \((D,\text{observable})\) fibre on the rank-open locus costs \(O(1)\) by bounded-degree isolated-fibre Bézout. Consequently each start score occurs \(O(1)\) times (and each end score too, since its difference is fixed), and each actual active root value occurs in a specified slot \(O(1)\) times. The omitted companion score has the same cap, and so does a prescribed actual companion root. A greedy deletion now gives \(\gg q\) genuine ordered pairs with **all** their leaves root-private across the family and all \(q\)-columns distinct, counting both starts and ends. Every retained pair has the same original nonzero native score jump and both genuine derivative labels, yet each starting absolute voltage \(z_i\) separately has bounded fibre multiplicity. Uniform or original-comparable weights on this family have both absolute-start effective supports \(\gg q\).

This is a genuinely cubic native-field example with actual physical root roles and companions. It cannot be read as an exact integer counterexample: choosing integer representatives, or making a CRT lift at another prime, need not give **any** shared literal \(h\) or literal \(U\) across the family. Its force is to rule out deriving a short absolute-voltage menu solely from the native CP94 derivative identities and the masks, even if all their rank-open algebraic properties are preserved.
