# B09/A02 mixed placement audit — the self-quotient Mellin expansion is spectrally tautological

**Status: PROVED exact mixed no-go + same-atom role mismatch. Scalar eighth remains OPEN.**

The preceding checkpoints establish:

- the A02 moving denominator can be carried exactly without freezing it;
- on the true fixed-level scalar source, the recovered switching phase itself
  is only a diagonal gauge;
- the isolated affine-center Mellin quotient
  \[
  \chi\!\left(\frac{uv}{L}\right)
  \]
  has the useful complete norm \(p^{3/2}\).

A tempting next step is to split the scalar phase into an affine-center
additive factor and a centered quotient, Mellin-expand the latter, and combine
the resulting character with the additive factor.

This note proves that this **self-quotient mixed route is exactly
spectrally tautological**. The mixed kernel has norm
\[
\sqrt p\,(p-1)^2,
\]
and the normalized Gauss coefficient from Mellin inversion restores the old
\(p(p-1)\) scale.

This sharply separates the failed A02 self-quotient mix from the genuinely
transverse literal B09 mixed theorem, whose additive voltage and Mellin
quotient are different rational functions on the same physical source plane.

## 1. Exact scalar factorization

Keep the same-level A02 notation
\[
L=\Delta\Sigma\ne0,
\qquad
u=\Delta A,
\qquad
v=\Delta B,
\]
with
\[
W_\square=-uv.
\]
The affine center is
\[
\Theta=\Delta-\frac{uv}{6L}.
\]
Hence
\[
\boxed{
\Delta
=
\Theta+\frac{uv}{6L}.
}
\tag{1}
\]

At additive scalar frequency \(\xi\ne0\), put
\[
c=\xi/6.
\]
Then
\[
\boxed{
e_p(\xi\Delta)
=
e_p(\xi\Theta)\,
e_p(cuv/L).
}
\tag{2}
\]

But
\[
e_p(\xi\Theta)
=
e_p(\xi\Delta)\,
e_p(-cuv/L),
\tag{3}
\]
so after the true source restriction the two quotient phases in (2) are
exact inverses around the diagonal scalar gauge.

Any gain obtained by expanding only one of them must survive this exact
cancellation. The calculation below shows it does not.

## 2. Mellin expansion of the correction

For \(x\ne0\),
\[
e_p(cx)
=
\frac1{p-1}
\sum_\chi
G(\bar\chi)\chi(c)\chi(x),
\tag{4}
\]
with the standard extension of multiplicative characters by zero at zero
for nonprincipal characters.

For a nonprincipal \(\chi\),
\[
\chi(uv/L)
=
\chi(u)\chi(v)\overline{\chi(L)}.
\tag{5}
\]
The coefficient in (4) has magnitude
\[
\frac{\sqrt p}{p-1}.
\tag{6}
\]

If (4) is inserted into (2), the nonprincipal character term is, after
removing the harmless scalar gauge \(e_p(\xi\Delta)\), the complete
difference kernel
\[
\boxed{
K_{\chi,c}(L,u,v)
=
\overline{\chi(L)}
\chi(u)\chi(v)
e_p(-cuv/L).
}
\tag{7}
\]

The sign of \(c\) is irrelevant for the norm.

## 3. Exact mixed operator norm

Consider convolution by
\[
K_{\chi,c}(L,u,v)
=
1_{L\ne0}\,
\overline{\chi(L)}
\chi(u)\chi(v)
e_p(cuv/L)
\tag{8}
\]
on \(\mathbf F_p^3\), where \(\chi\) is nonprincipal and \(c\ne0\).

Its additive-Fourier eigenvalue at \((\gamma,r,s)\) is
\[
\Lambda_{\chi,c}(\gamma,r,s)
=
\sum_{L\ne0,u,v}
\overline{\chi(L)}
\chi(u)\chi(v)
e_p\!\left(
cuv/L+\gamma L+ru+sv
\right).
\tag{9}
\]

At the zero additive frequency,
\[
(\gamma,r,s)=(0,0,0),
\]
sum first in \(v\). For every \(L,u\ne0\),
\[
\sum_v\chi(v)e_p(cuv/L)
=
G(\chi)\,
\overline{\chi(cu/L)}.
\]
Therefore
\[
\begin{aligned}
\Lambda_{\chi,c}(0,0,0)
&=
G(\chi)
\sum_{L,u\ne0}
\overline{\chi(L)}\chi(u)
\overline{\chi(cu/L)}
\\
&=
G(\chi)\overline{\chi(c)}
\sum_{L,u\ne0}1.
\end{aligned}
\]
Hence
\[
\boxed{
\Lambda_{\chi,c}(0,0,0)
=
G(\chi)\overline{\chi(c)}(p-1)^2.
}
\tag{10}
\]
Since \(|G(\chi)|=\sqrt p\),
\[
|\Lambda_{\chi,c}(0,0,0)|
=
\sqrt p\,(p-1)^2.
\tag{11}
\]

Conversely, summing first in \(v\) at arbitrary \((\gamma,r,s)\) expresses
each remaining \((L,u)\)-term as either zero or one Gauss sum of magnitude
\(\sqrt p\). There are at most \((p-1)^2\) such pairs. Therefore
\[
|\Lambda_{\chi,c}(\gamma,r,s)|
\le
\sqrt p\,(p-1)^2.
\tag{12}
\]

Thus the zero mode is extremal and
\[
\boxed{
\|K_{\chi,c}*\|_{2\to2}
=
\sqrt p\,(p-1)^2.
}
\tag{13}
\]

This is an exact theorem, not merely a lower-bound obstruction.

## 4. Mellin normalization restores the old \(p^2\) scale

Multiply (13) by the nonprincipal Mellin coefficient size (6):
\[
\frac{\sqrt p}{p-1}
\cdot
\sqrt p\,(p-1)^2
=
\boxed{
p(p-1).
}
\tag{14}
\]

That is exactly the old all-switch additive scale.

So the isolated quotient-character gain
\[
p^2\longrightarrow p^{3/2}
\]
from the previous checkpoint is canceled when that character is obtained by
Mellin-expanding the **same quotient phase** which is already present
additively.

There is no free saving from decomposing an exact unitary gauge into a
Mellin superposition.

## 5. Why the literal B09 mixed theorem is genuinely different

The literal B09 reverse mixed theorem keeps, on one physical source pair
\(s=(x,y)\) and target pair \(t=(a,b)\),

\[
e_p(W_t(s))\,\chi(\theta(s,t)),
\]
where
\[
W_t(s)
=
\frac{[\xi r+\eta(a-x)](G-D)}{j-r}
\tag{15}
\]
and
\[
\theta(s,t)
=
\frac{j}{G}
\frac{(P(a)-P(x))(Q(a,b)-(G/j^2)r)}
{B_{\rm B09}(x,y;a,b)}.
\tag{16}
\]

These are **not the same rational function**. The proof of the \(O_k(p)\)
completed correlation uses precisely this transversality:

- an irreducible horizontal Kummer divisor survives in the multiplicative
  quotient;
- the additive pencil is nonconstant on that divisor;
- the resulting direct image has bounded conductor and square-root
  cancellation after the final additive trace.

The self-quotient kernel (8) has the opposite behavior: its Kummer character
and additive phase are functions of the same \(uv/L\), so the Gauss sum
straightens them into the coherent zero mode (10).

Therefore the reverse mixed B09 theorem cannot be replaced by a generic
statement saying “additive + Mellin on a moving denominator is good”.
The two functions must be algebraically transverse.

## 6. Exact same-atom role map

The A01 conditional source makes the physical roles explicit.

Take two original chords in one first-prime row,
\[
i=(x,y),\qquad k=(z,w).
\]
The true conditional scalar record is the crossed edge
\[
\boxed{
e(i,k)=(U,V),
\qquad
U=(x,w),\quad V=(y,z).
}
\tag{17}
\]

The natural B09 transition on the same four roots is
\[
\boxed{
\text{source}=(x,y),
\qquad
\text{target}=(z,w).
}
\tag{18}
\]
Thus the literal B09 denominator
\[
B_{\rm B09}
=
(z-x)R_2(w,y)-(w-y)R_2(z,x)
\tag{19}
\]
is an **internal four-root crossed denominator of one scalar record**.

By contrast, the A02 affine-center denominator
\[
L=\Delta\Sigma
\tag{20}
\]
appears only after taking **two scalar records on the same exact level** and
forming their eight-root rectangle.

Therefore \(B_{\rm B09}\) and \(L\) live at different tensor levels:

\[
\boxed{
B_{\rm B09}:
\text{ one record / four roots},
\qquad
L:
\text{ two records / eight roots}.
}
\tag{21}
\]

No single-transition identification between them is possible merely by
renaming endpoints.

## 7. What paired B09 actually produces

For an original covariance atom with two record vertices
\[
q=(c,c')\in\mathcal R_g^2,
\qquad
d=(e,e')\in\mathcal R_h^2,
\]
the two opposite crossed B09 transitions are
\[
R_+=(c,e),
\qquad
R_-=(e',c').
\]

The already-proved paired first-phase normal form gives, after separable
vertex gauges,
\[
\boxed{
K_\chi(q,d)
=
\chi(s_0-r_0)\chi(r_1-s_1),
}
\tag{22}
\]
where
\[
r_0=g/j_0^2,\quad r_1=g/j_1^2,
\qquad
s_0=h/k_0^2,\quad s_1=h/k_1^2.
\tag{23}
\]

This is a genuine vertex-attached two-axis Paley kernel and it preserves the
original row masses \(1/(N_gN_h)\).

However, (22) contains no factor
\[
\overline{\chi(\Sigma(d)-\Sigma(q))}
\tag{24}
\]
and hence does not by itself supply the A02 affine-center reciprocal
denominator.

The newest shared-character × voltage theorem is stronger still: after the
real voltage coordinate fixes the gap ratio, the one physical B09 character
fixes the second B09 phase and yields a normalized squared-energy factor
\(12/p\) at fixed original source row and crossed modular level. The exact
record level can already be inserted by the row-carry Fourier commutation
lemma without copying coefficients.

Its remaining placement problem is **cross-row aggregation**, not the
moving A02 denominator.

## 8. Strongest verified scalar-source interface after this audit

The valid interfaces can now be stated without conflation:

1. **A02 additive quotient:** exact and lossless, but on the true scalar
   source it is a diagonal gauge and gives no saving by itself.

2. **A02 isolated affine-center Mellin quotient:** exact complete norm
   \(p^{3/2}\), physical \((t,\Sigma,A,B)\)-fibre at most \(12\), original row
   weights may remain Hilbert-valued.

3. **A02 self-quotient additive × Mellin combination:** exact norm
   \(\sqrt p(p-1)^2\) before Mellin normalization and therefore
   \(p(p-1)\) after normalization. This route is spectrally tautological.

4. **Literal B09 mixed additive × Mellin operator:** genuinely transverse
   rational functions; completed correlation \(O_k(p)\) on the true
   two-dimensional source plane. This is a real saving theorem.

5. **Paired B09 shared-character × voltage Plancherel:** normalized
   squared-energy factor \(12/p\), accepts arbitrary Hilbert-valued
   coefficients and therefore exact lifts, A02 codes and original row
   factors.

6. **Row-carry placement:** exact scalar level can be imposed before/inside
   the paired B09 transform with no coefficient replication.

The missing bridge is now completely specific:

> place the paired/literal B09 transverse mixed gain across the original
> row-pair aggregation while retaining \(1/(N_gN_h)\). Do not try to obtain
> that gain by Mellin-expanding the same A02 quotient phase.

## 9. Successor

The highest-value successor is the cross-row scalar source itself.

At fixed \(p\), after exact-level carry Fourier and the normalized B09
\((\chi,\xi)\) transform, study the operator in original row vertices
\[
(g,h)
\]
with the untouched masses
\[
1/(N_gN_h).
\]

A closing argument must either:

- exploit the vertex-attached paired-B09 coordinates (22) before the
  \((g,h)\)-sum;
- prove a weighted fan-load/codegree theorem for the cross-row source;
- or show that a supercritical cross-row norm forces an already-paid
  repeated-line / repeated-phase / endpoint collision.

Any route which first squares each outer anchor returns the C01 positive
covariance and is circular.
