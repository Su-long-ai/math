# A unique exposed infinity product makes full B04 paths endpoint-primitive

**Closed interface:** on the genuine pure-cubic B04 path, after an original-scale leading-shape deletion, a full cubic tower never loses degree on passing to its two endpoint coordinates. Consequently a long arc of length \(L>k\) with full degree \(3^L\) rules out a nonconstant identity component on a \(2k\)-edge polygon. This does not supply the full-path tower hypothesis, count all cycles, or prove the unrestricted scalar eighth.

## 1. The edge gate: distinct nonzero multipliers modulo roots of unity

Use the exact cubic switch, with physical forward coordinate \(W\), successor \(W'=W+R\), and true affine shape \(\alpha,L_0\):
\[
 A_1=2\alpha L_0+\alpha^2-1,\qquad A_2=3\alpha L_0^2+3\alpha^2L_0+\alpha^3-1,
 \qquad A_2R^3+3A_1WR^2+3(\alpha-1)W^2R=u.
\]
Here \(u\ne0\) is the exact native oriented level, and harmless fixed scalings of the variables and \(u\) can be absorbed. Setting \(M=W'/W\), the edge at infinity has polynomial
\[
 (M-1)q(M),\qquad
 q(M)=A_2M^2+(-2A_2+3A_1)M+A_2-3A_1+3(\alpha-1).
\]
Require the three roots \(1,\mu_+,\mu_-\) to be nonzero and pairwise distinct **modulo roots of unity**, in characteristic zero. This also requires the displayed cubic to be of degree three. Reversing an edge inverts the multipliers, so this is orientation-independent. In particular simple nonzero roots hold at infinity in both orientations.

These tests are all fixed nonzero bounded-degree polynomials in the rational shape. Write \(q(T)=aT^2+bT+c\), require \(a c\ne0\), and exclude
\[
 \operatorname{Res}\bigl(q,(T^2-1)(T^2+1)(T^2+T+1)(T^2-T+1)\bigr)=0,
 \qquad \prod_{j=0}^4 (b^2-jac)=0.
\]
The first excludes a root of unity among the two quadratic roots, since their splitting field has degree at most two and a root of unity in such a field has order \(1,2,3,4\), or \(6\). If their ratio \(r=\mu_+/\mu_-\) is a root of unity in that same field, \(r+r^{-1}=b^2/(ac)-2\) lies in \(\{-2,-1,0,1,2\}\), excluded by the second test. The case \(j=4\) excludes a double root; \(q(1)\ne0\) also follows from the first test. At the shape \((\alpha,L_0)=(2,0)\) one has \(q=7T^2-5T+1\), both roots have complex absolute value \(1/\sqrt7\), and \(b^2/(ac)=25/7\), so none of these gates is an identity. By [the native physical polynomial prime cut, §3](support-native-physical-polynomial-prime-cut.md), clearing the true shape denominators allows these fixed gates to be deleted at the original \(O_\eta(M^\eta n^5)\) scale on the genuine root-injective \(p\mid u\) support. Shape choices are those of the actual records. This invokes that count, not any hypothesis of joint Galois disjointness.

## 2. All local path branches, in both coordinate conventions

Work over an algebraically closed field \(k\) of characteristic zero. For \(L\) consecutive edges, assume their path component has full degree \(3^L\) over the start. First use the **physical** variables \(W_0,\ldots,W_L\). With \(t=1/W_0\), every root \(M=\mu\) of each leading edge polynomial is simple and nonzero. Given \(W_{i-1}=a t^{-1}+O(1)\) with \(a\ne0\), the switch equation for the ratio \(W_i/W_{i-1}\) is the indicated cubic perturbed by \(u_i/W_{i-1}^3\), with all perturbations regular and zero at \(t=0\). Simple-root formal Hensel gives exactly one Laurent solution for each of the three ratio choices. It has leading term \(W_i=\mu_i a t^{-1}+O(1)\). Iterating gives \(3^L\) distinct local path tuples and the endpoint rate
\[
                 W_L/W_0\longrightarrow\prod_{i=1}^L\mu_i.
\]
The full-degree hypothesis means all these tuples give embeddings of the same path function field. Indeed, over the rational function field of the start, the edge equations each have degree at most three in their new coordinate, hence the finite generic path algebra has dimension at most \(3^L\); a field component of degree \(3^L\) exhausts it. Conversely the described local tuples supply that many solutions. This argument also handles a reversed edge, with inverse leading roots and its own signed level.

In the **cube-coordinate** convention put \(Z_i=W_i^3\). Work directly with \(t=1/Z_0\), not with \(1/W_0\). The ratio equation is the edge cubic
\[
             (M-1)q(M)=u_i/Z_{i-1},\qquad Z_i=M^3 Z_{i-1},
\]
and Hensel again gives three local choices. Their **cube-coordinate** leading rates are \(\mu_i^3\), so
\[
                 Z_L/Z_0\longrightarrow\prod_{i=1}^L\mu_i^3 .
\]
No collision has been introduced here: equality of rates of two choices would make their physical ratio a root of unity, which is excluded. The same holds for distinctness modulo roots of unity after cubing. Hence the cube-coordinate local tuples give all embeddings of its own full-degree path field if the full-degree hypothesis was proved in \(Z\) rather than \(W\). This does not assume that \(Z_i\) and \(W_i\) individually generate the same field.

If the full \(3^L\) degree was established over \(\mathbb Q(W_0)\) or \(\mathbb Q(Z_0)\), the characteristic-zero geometric-degree requirement is automatic here. The Hensel coefficient recursion builds every branch in \(K_0((t))\), where \(K_0\) is the multiquadratic compositum of the rational leading quadratic splitting fields. Any constant algebraic over \(\mathbb Q\) in \(K_0((t))\) belongs to \(K_0\) (formal differentiation of a separable constant-coefficient equation gives zero derivative, so the Laurent series is constant). Thus the algebraic constant field of the degree-\(3^L\) arithmetic path has degree dividing both \(3^L\) and the power of two \([K_0:\mathbb Q]\), so has degree one. In characteristic zero the path extension is regular and remains a field over \(\overline{\mathbb Q}\). This does not turn a path bound on a reduced finite-field component into a characteristic-zero field statement.

## 3. The unique extreme product, and why one such product is enough

Let \(\Gamma\subset k^\times\) be the finitely generated multiplicative group generated by the finite set of all leading roots of all edges. Modulo its torsion it is a free abelian group \(\mathbb Z^r\). On this lattice choose a real linear functional \(w\) separating the three root classes **within each edge**; the forbidden set is a finite union of proper hyperplanes because of §1. Write the group law additively after quotienting by torsion. In every edge choose its unique \(w\)-maximal root class. The tuple of those choices has a strictly unique maximal total \(w\)-value: deviating in any one edge strictly lowers the sum and cannot be offset at other edges. In particular its leading endpoint ratio is distinct, even modulo roots of unity, from the endpoint ratios of **all** other local paths. In cube coordinates the same functional is simply multiplied by three.

Let \(K\) be the full path field, \(B=k(W_0)\) and \(E=k(W_0,W_L)\), or respectively \(B=k(Z_0)\), \(E=k(Z_0,Z_L)\). The chosen embedding of \(K\) into the algebraic closure of the Laurent field is the **only** embedding with its image of the final coordinate, because any other such embedding would have the same leading ratio. But in characteristic zero each embedding of \(E\) over \(B\) has exactly \([K:E]\) extensions to embeddings of \(K\) over \(B\). Thus
\[
                 [K:E]=1,\qquad [E:B]=3^L.
\]
Only **one** exposed product was needed. No assumption that all products are distinct, that the leading splitting fields are disjoint, or that the other local path tuples separate was made. For a basic two-/three-step warning, repeat the leading polynomial \(7T^2-5T+1\) at every step. Nontrivial products repeat under permutations of the choices: there are only six distinct leading products among nine two-step tuples, and ten among twenty-seven three-step tuples. The \(\mu_\pm=(5\pm\sqrt{-3})/14\) have absolute value \(1/\sqrt7\), and \(\mu_+/\mu_-\) is not torsion, so these counts follow by the multiplicities of the two nonunit factors. The all-unit branch is nevertheless uniquely exposed; this illustration is about leading tuples and does not presume irreducibility of a repeated exact edge.

## 4. Identity-component exclusion on the whole polygon

Suppose a genuine \(2k\)-edge polygon satisfies the gate on every edge and has a consecutive arc of length \(L=k+s>k\) with full degree \(3^L\) in the chosen physical or cube coordinates. If there were an identity component with nonconstant source, its long-arc projection would dominate the long path field (the generic long path is the sole full field). The two endpoints of that long arc would thus have degree \(3^L\) over the start by §3. On the identity component they also lie at the ends of a complementary arc of length \(2k-L< L\) traversed in reverse from the same starting coordinate. Every step has degree at most three in that orientation, so the endpoint degree is at most \(3^{2k-L}\), a contradiction. This is precisely the identity-component obstruction, not a bound for count/weights on all finite cycle solutions. No closure of the scalar eighth is reported.

[Exact regression](../experiments/check_support_unique_infinity_product.py) verifies the physical/cube multiplier rules, the torsion-gate witness, and the genuine two-/three-step leading-product multiplicities.
