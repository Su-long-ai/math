# C01 checkpoint 29 — the Mellin-\(J\) copy does not remove the gamma-zero endpoint-to-\(V\) replication

**Status: PROVED integration obstruction / exact hidden copy degree. Scalar eighth remains OPEN.**  
Branch: research/c01-global-endpoint-sum  
Issue: #22

Checkpoint 27 proves a genuine positive result:

> once a compressed alternate inner endpoint \(V\) is already present,
> the generic label change
> \[
> (V,\lambda)\longleftrightarrow(V,J)
> \]
> has only \(M^{o(1)}\) \(\ell^2\)-copy cost.

This does **not** yet imply that the gamma-zero conditional-state Gram
factors through fixed-\(J\) blocks at subpower cost.

There is one earlier replication map:
\[
\boxed{
\text{conditional endpoint state }e
\longrightarrow
\text{compressed }V.
}
\]
At gamma zero its degree is only known to be \(n^{1+o(1)}\), and this
factor is exactly the missing power.

The forgotten coordinate is one alternate pair-score residue \(C\).

## 1. True shared-frequency equations

Take a fixed source conditional state
\[
e=((x,y),(x',y'))
\]
and an output state
\[
e'=((u,v),(u',v')).
\]

Use alternate vertices
\[
U_0=(x,y'),\qquad V_0=(y,x'),
\]
\[
U_1=(u',v),\qquad V_1=(v',u).
\]

At true Mellin scaling \(\lambda\), the corrected shared-frequency
constraints are
\[
\Phi(U_0)=\lambda\Phi(V_1),
\qquad
\Phi(U_1)=\lambda\Phi(V_0),
\tag{1}
\]
and the original same-row conditions give
\[
T(U_0)=T(V_0),
\qquad
T(U_1)=T(V_1)
\pmod p.
\tag{2}
\]

For fixed source \(e\), both \(U_0,V_0\) are fixed.

Thus for fixed \((e,\lambda)\),
\[
\boxed{
\Phi(V_1)=A_1:=\lambda^{-1}\Phi(U_0),
\qquad
\Phi(U_1)=A_2:=\lambda\Phi(V_0).
}
\tag{3}
\]
But gamma zero imposes no prescribed value of
\[
\boxed{C:=T(V_1)=T(U_1).}
\tag{4}
\]

## 2. Fixed potential alone has a linear physical pair fibre

For the depressed cubic,
\[
\phi(z)=3z^2+2bz
\]
is quadratic.

For one prescribed residue \(A_1\), the pair equation
\[
\Phi(a,b)=\phi(a)+\phi(b)=A_1
\]
has at most two residue choices of \(b\) after \(a\) is fixed.

Hence on the critical root core
\[
\boxed{
R_\Phi(A_1)
:=
\#\{V_1\in A^2:\Phi(V_1)=A_1\}
\le
2n\,M^{o(1)}.
}
\tag{5}
\]

No existing theorem improves (5) to \(M^{o(1)}\) uniformly for arbitrary
sparse \(A\).

## 3. Once \(V_1\) is chosen, \(U_1\) is constant-fibre

For one candidate \(V_1\), its pair score
\[
C=T(V_1)
\]
is fixed.

The target \(U_1\) must satisfy
\[
T(U_1)=C,\qquad
\Phi(U_1)=A_2.
\]
The modular \((T,\Phi)\) pair-code theorem gives at most six residue
solutions, hence only \(M^{o(1)}\) physical lifts.

Therefore
\[
\boxed{
\deg(e,\lambda)
\le
12n\,M^{o(1)}
}
\tag{6}
\]
for the source-state to output-state shared-frequency relation.

The same argument applies in reverse.

Thus the corresponding endpoint-level Schur bound is only
\[
\boxed{
\|{\mathcal G}_\lambda\|_{2\to2}
\lesssim n^{1+o(1)}
}
\tag{7}
\]
before the genuine row/root normalizations are inserted.

This is exactly one power worse than the desired subpower replication.

## 4. Fixing the forgotten pair score makes the fibre absolute

If in addition one fixes
\[
C=T(V_1)=T(U_1),
\]
then both output pair vertices satisfy prescribed pair-code values:
\[
(T(V_1),\Phi(V_1))=(C,A_1),
\]
\[
(T(U_1),\Phi(U_1))=(C,A_2).
\]
Each has at most six residue solutions. Therefore
\[
\boxed{
\#\{e':e,\lambda,C\text{ fixed}\}
\le36\,M^{o(1)}.
}
\tag{8}
\]

So the entire hidden \(n\)-loss is the copy map
\[
(e,\lambda)\longrightarrow C.
\]

## 5. Why checkpoint 27 remains correct

Checkpoint 27 starts **after** the compressed endpoint
\[
V=(V_0,V_1)
\]
has been formed.

At that stage the exact C02 potential difference \(J\) does determine the
Mellin scaling up to \(O(1)\), and fixed \((V,\lambda)\) has subpower outer
fibre. Its Mellin-to-\(J\) incidence operator is therefore genuinely
subpower.

The invalid inference would be to prepend the endpoint-to-\(V\) map and
silently assume that this earlier map is also bounded.

It is not: (6) is the current sharp unconditional estimate.

## 6. Relation to the gamma-zero obstruction

The pair score \(C\) is precisely the coordinate Fourier-dual to the
\(\gamma\)-frequency in the three-code transform.

For nonzero/all-\(\gamma\) square functions, Parseval retains this
coordinate and checkpoint 14 obtains the missing \(n^{-1}\) scale.

Projecting to gamma zero forgets \(C\). Equation (6) is the physical
operator form of the same loss.

Thus the following three observations are the same obstruction in
different languages:

1. the projected \((A,B)\)-cell may contain \(O(n)\) physical records;
2. the gamma-zero Kloosterman argument loses one power;
3. the endpoint state \(e\) can copy into \(O(n)\) compressed \(V\)'s at
   fixed Mellin scaling.

## 7. Corrected operator factorization target

The symbolic factorization proposed in checkpoint 27,
\[
\mathcal G_{\gamma=0}^{\rm gen}
\stackrel{?}{=}
\mathcal I^\ast
\left(\bigoplus_JK_J\right)
\mathcal I,
\]
is incomplete.

A correct schematic factorization must include the score-copy map
\[
\mathcal C:
(e,\lambda)\mapsto(e,\lambda,C),
\]
followed by the constant-fibre pair-code map and then the Mellin-\(J\)
copy:
\[
\boxed{
\mathcal G_{\gamma=0}^{\rm gen}
=
\mathcal C^\ast
\mathcal B^\ast
\mathcal I^\ast
\left(\bigoplus_J K_J\right)
\mathcal I
\mathcal B
\mathcal C
}
\tag{9}
\]
at the schematic support level.

Here
\[
\|\mathcal B\|,\|\mathcal I\|\le M^{o(1)},
\]
but current information gives only
\[
\boxed{
\|\mathcal C\|^2\le n^{1+o(1)}.
}
\tag{10}
\]

This exactly cancels the \(n^{-1}\) fixed-\(J\) Schur gain.

## 8. Successor

Further fixed-\((V,\lambda,J)\) fibre improvements cannot close C01.

A closing theorem must control the score-copy map \(\mathcal C\) by using
information beyond the projected potential pair:
- row normalization before the \(C\)-projection;
- a non-coboundary B09/B01 phase that varies across the \(C\)-fibres;
- or an averaged pair-score energy theorem showing that the \(O(n)\)
  potential fibre cannot be coherent on the actual maximal-excess block.

Equivalently, recover one full power from the distribution of
\[
T(V_1)
\]
inside one fixed pair-potential fibre.

No global STATUS.md or HANDOFF.md edit is made.
