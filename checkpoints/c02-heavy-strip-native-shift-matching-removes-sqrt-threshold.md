# C02 checkpoint — distinct q-columns remove the heavy-strip square-root spectral threshold

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted positive-to-signed strengthening on the canonical root-private CRT strip. Scalar eighth remains OPEN at the subsequent TT*/normalization comparison.

This directly strengthens main
\`checkpoints/c01-heavy-strip-weighted-joint-parseval-effective-support.md\`.

That checkpoint proves, for pair atoms \(e\) in one root-private same-\(h\)
strip, the exact nonprincipal joint spectral identity
\[
\mathcal V_{\rm np}
=
\sum_{\tau,H,c}M_{\tau,H,c}^2
-
\frac1{q-1}\sum_{\tau,H}M_{\tau,H}^2.
\tag{1}
\]
With
\[
Q=\sum_ea_e^2,
\]
it used
\[
\sum_{\tau,H,c}M_{\tau,H,c}^2\ge Q
\tag{2}
\]
but bounded the principal marginal only by \(P^2\).  This produced the
effective-support condition \(P^2/Q<q\), and for equal leaf weights the
apparent strip threshold \(m<\sqrt q\).

On the actual CRT strip there is a stronger deterministic fact:

> every leaf has a distinct q-native first code coordinate \(C_j\), namely
> its q-column \(j\).

Therefore for every fixed native shift
\[
\tau=C_k-C_j,
\]
the directed leaf-pair relation is a partial matching.

This implies, for arbitrary nonnegative pair-atom weights,
\[
\boxed{
\sum_{\tau,H}M_{\tau,H}^2
\le
mQ,
}
\tag{3}
\]
where \(m\) is the number of leaves in the strip.

Hence
\[
\boxed{
\mathcal V_{\rm np}
\ge
Q\left(1-\frac{m}{q-1}\right).
}
\tag{4}
\]

Now use root privacy.  Every leaf contains four physical roots and distinct
leaves are disjoint, so
\[
\boxed{4m\le n.}
\tag{5}
\]
The canonical second-prime bank is chosen in fixed comparable intervals
inside
\[
[n,4n],
\]
hence
\[
q\ge n
\]
up to the harmless endpoint convention.  Therefore
\[
\frac{m}{q-1}
\le
\frac14+o(1).
\tag{6}
\]

Combining:
\[
\boxed{
\mathcal V_{\rm np}
\ge
\left(\frac34-o(1)\right)Q
}
\tag{7}
\]
on **every** root-private canonical strip, with no restriction
\(m<\sqrt q\).

For the unweighted rectangle-count source,
\[
a_e=1,\qquad Q=T,
\]
so
\[
\boxed{
\mathcal V_{\rm np}
\gg T
\asymp m^2.
}
\tag{8}
\]

Thus both the sub-square-root and super-square-root heavy-strip branches
supply a genuine nonprincipal
\[
(\gamma,\chi,\xi_H)
\]
joint spectral lower at the same pair-\(\ell^2\) scale.  The square-root
threshold in the previous lower is an artefact of forgetting the native
\(\tau\)-matching structure before estimating the principal character.

No new character, voltage frequency or projector is introduced.

---

## 1. Native score coordinate is injective on the strip

Fix one canonical strip
\[
\mathcal B=\{R_j:j\in J\}
\]
on two p-rows \(i\ne i'\) and one exact nonzero q-native level \(h\).

The vertical q-record
\[
R_j=(U_{ij},U_{i'j})
\]
uses two binary pairs in the same q-column \(j\).  Its genuine q-native
three-code first coordinate is therefore
\[
\boxed{C(R_j)=j}
\tag{9}
\]
up to the fixed affine/orientation convention already recorded in
\`c01-dual-prime-vertical-record-projection-order.md\`.

Different leaves use different q-columns, so
\[
j\ne k
\Longrightarrow
C(R_j)\ne C(R_k).
\tag{10}
\]

For an ordered leaf pair \(e=(j,k)\), the native additive difference label is
\[
\boxed{
\tau_e=C(R_k)-C(R_j).
}
\tag{11}
\]

Fix \(\tau\).  Given the source leaf \(j\), equation (11) prescribes
\[
C(R_k)=C(R_j)+\tau.
\]
Because the C-coordinate is injective on the strip, there is at most one
target leaf \(k\).

Likewise fixing \(k\) leaves at most one source \(j\).

Thus:
\[
\boxed{
\text{for every fixed }\tau,\ 
\{(j,k):\tau_{jk}=\tau\}
\text{ is a directed matching.}
}
\tag{12}
\]

Deleting native coordinate axes or any other physical pair condition only
deletes matching edges.

---

## 2. Weighted principal marginal energy

Let \(\mathcal P\) be any retained ordered pair-atom family in the strip,
for example the live nonzero-product sector.

Give each atom \(e\in\mathcal P\) an arbitrary nonnegative coefficient
\[
a_e\ge0.
\]

For the genuine relative-voltage label \(H_e\), put
\[
M_{\tau,H}
=
\sum_{\substack{e\in\mathcal P\\
(\tau_e,H_e)=(\tau,H)}}a_e.
\tag{13}
\]

Let
\[
r_{\tau,H}
=
\#\{e\in\mathcal P:(\tau_e,H_e)=(\tau,H)\}.
\]

By (12),
\[
r_{\tau,H}\le m.
\tag{14}
\]

Cauchy inside one cell gives
\[
M_{\tau,H}^2
\le
r_{\tau,H}
\sum_{\substack{e\in\mathcal P\\
(\tau_e,H_e)=(\tau,H)}}a_e^2
\le
m
\sum_{e\in{\rm cell}}a_e^2.
\tag{15}
\]

Sum over all \((\tau,H)\).  Every atom occurs exactly once:
\[
\boxed{
\sum_{\tau,H}M_{\tau,H}^2
\le
m\sum_{e\in\mathcal P}a_e^2
=
mQ.
}
\tag{16}
\]

This is (3).

No target-fibre theorem in \(H\) is needed; the gain comes entirely from
the genuine q-native score coordinate already present in the same joint
transform.

---

## 3. Insert the exact joint Parseval identity

For the full cell masses
\[
M_{\tau,H,c},
\]
main proves
\[
\mathcal V_{\rm np}
=
\sum_{\tau,H,c}M_{\tau,H,c}^2
-
\frac1{q-1}\sum_{\tau,H}M_{\tau,H}^2.
\tag{17}
\]

Because coefficients are nonnegative,
\[
\sum_{\tau,H,c}M_{\tau,H,c}^2
\ge
\sum_ea_e^2
=
Q.
\tag{18}
\]

Use (16):
\[
\mathcal V_{\rm np}
\ge
Q-\frac{mQ}{q-1}.
\]

Hence
\[
\boxed{
\mathcal V_{\rm np}
\ge
Q\left(1-\frac{m}{q-1}\right).
}
\tag{19}
\]

Compare this with the previous universal bound
\[
Q\left(1-\frac{P^2/Q}{q-1}\right).
\]
The effective pair support \(P^2/Q\), which is \(m^2\) for equal leaf
weights, has been replaced by the **leaf support \(m\)**.

This is a full square-root improvement in the dangerous diffuse regime.

---

## 4. Root privacy makes the factor uniformly positive

Use the canonical colour class from
\`notes/integrator-zero-curl-heavy-strip-inverse.md\`.

Every leaf \(R_j\) contains four distinct physical roots, and different
leaves are globally root-disjoint.  Therefore
\[
4m\le n.
\tag{20}
\]

The two native prime banks in
\`notes/support-two-native-root-scale-primes-on-transverse-score-shifts.md\`
are disjoint fixed-comparable intervals inside
\[
[n,4n].
\]
In particular
\[
q\ge n
\]
after fixing the canonical convention.

Thus
\[
\frac{m}{q-1}
\le
\frac{n/4}{n-1}
=
\frac14+o(1).
\tag{21}
\]

Equation (19) gives
\[
\boxed{
\mathcal V_{\rm np}
\ge
\left(\frac34-o(1)\right)Q.
}
\tag{22}
\]

Even if the prime intervals are later shifted to
\[
q\ge c n
\]
for another fixed \(c>1/4\), the same proof gives the positive constant
\[
1-\frac1{4c}+o(1).
\]

So no square-root strip dichotomy is needed on the current canonical bank.

---

## 5. Unweighted canonical source

For the literal positive rectangle-count source, pair atoms carry unit
coefficient:
\[
a_e=1.
\]

If \(T=|\mathcal P|\) denotes the retained nonzero-product ordered pairs,
\[
Q=T.
\]

Hence
\[
\boxed{
\mathcal V_{\rm np}
\ge
\left(\frac34-o(1)\right)T.
}
\tag{23}
\]

On the live branch where the native coordinate-axis sectors do not carry a
fixed fraction,
\[
T\asymp m(m-1)\asymp m^2.
\]

Therefore
\[
\boxed{
\mathcal V_{\rm np}\gg m^2.
}
\tag{24}
\]

This is exactly the pair-count scale of the positive zero-curl strip.

---

## 6. Weighted product-leaf version

Suppose the pair atom coefficient is the genuine product
\[
a_{jk}=w_jw_k
\]
on some retained ordered pair subset.

No dyadic assumption is required for (19)--(22).

Put
\[
Q
=
\sum_{(j,k)\in\mathcal P}w_j^2w_k^2.
\tag{25}
\]

Then
\[
\boxed{
\mathcal V_{\rm np}
\ge
\left(\frac34-o(1)\right)
\sum_{(j,k)\in\mathcal P}w_j^2w_k^2.
}
\tag{26}
\]

Thus the joint transform recovers a constant fraction of the **true
pair-atom \(\ell^2\) mass** on every root-private strip, irrespective of the
leaf effective support \(W_1^2/W_2\).

The remaining \(P\to Q\) homogeneity issue is now entirely outside the
character principal-mode subtraction: it is only the scalar question of
how much pair-\(\ell^2\) mass the original frozen CRT lower supplies.

---

## 7. Relation to the integrated TT* upper

The existing two-port/relative-frame upper uses the same legitimate joint
spectral variables:

- q-native additive \(\gamma\) on \(\tau\);
- the one genuine q-native multiplicative character \(\chi\) on \(c\);
- the actual relative graph-voltage frequency \(\xi_H\).

This checkpoint changes only the lower estimate for the **same transform**.

Therefore the next step is now clean:

1. insert the canonical strip pair weights into \(Q\);
2. apply the already-proved relative-frame / two-port TT* upper to
   \(\mathcal V_{\rm np}\);
3. compare exponents strip-by-strip and then sum the heavy-strip packing.

There is no longer a separate super-square-root lower branch.

---

## 8. Scope

This result relies on the specific canonical CRT strip facts:

1. one leaf per q-column;
2. q-native first code coordinate equals that column;
3. global root privacy of the selected colour class;
4. root-scale second prime \(q\ge n\).

It is not a theorem for an arbitrary synchronized two-port book whose leaves
may repeat the native score coordinate.

It does not by itself prove the TT* upper has the correct scalar
normalization.  It proves the exact positive-to-signed lower needed to make
that comparison on **all** canonical heavy strips.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
