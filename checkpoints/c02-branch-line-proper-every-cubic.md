# C02 checkpoint — branch-line source locus is proper for every fixed rational cubic

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED uniform-in-\(\kappa\) genericity: for every fixed rational depressed cubic, the source chords supporting one-port branch-line critical cylinders form a proper algebraic subset of the live source plane.

Continue c02-branch-line-generic-source-no-go.md.

The previous checkpoint proved nongenericity in the full \((x,y,\kappa)\)-parameter space from one witness.

The present checkpoint strengthens this to every fixed rational
\[
\kappa.
\]

For the fixed source chord
\[
\boxed{
c=(5,3),
}
\tag{1}
\]
keep \(\kappa\) symbolic and let
\[
H_\kappa(A,q)
\]
be the primitive residual ramification polynomial of the target-label map
\[
F_c:(A,q)\mapsto(\zeta,\theta).
\]

Exact calculation over the function field
\[
\mathbf Q(\kappa,A)
\]
gives:

1. \(H_\kappa\) has \(q\)-degree \(8\), total \((A,q)\)-degree \(11\), and no \(\kappa\)-content:
   \[
   \boxed{
   \gcd_{\mathbf Q[\kappa]}
   \{\text{coefficients of }H_\kappa\}=1;
   }
   \tag{2}
   \]

2. in the finite projective-slope chart
   \[
   R=-\frac{\theta_q}{\zeta_q},
   \]
   let \(T_{\rm fin}\) be the numerator of the tangential derivative of \(R\) along \(H_\kappa=0\). Then
   \[
   \boxed{
   \gcd_{\mathbf Q(\kappa,A)[q]}
   (H_\kappa,T_{\rm fin})=1;
   }
   \tag{3}
   \]

3. if
   \[
   \mathcal R_{\rm fin}(A,\kappa)
   =
   \operatorname{Res}_q(H_\kappa,T_{\rm fin}),
   \]
   then after cancellation its numerator has
   \[
   \deg_A=92,\qquad \deg_\kappa=49,
   \]
   and the gcd of all its coefficients as polynomials in \(\kappa\) is
   \[
   \boxed{1;}
   \tag{4}
   \]
   the denominator also has \(\kappa\)-content \(1\);

4. in the reciprocal/infinite-slope chart
   \[
   R^\vee=-\frac{\zeta_q}{\theta_q},
   \]
   the corresponding resultant numerator has
   \[
   \deg_A=96,\qquad \deg_\kappa=54,
   \]
   again with coefficient gcd
   \[
   \boxed{1,}
   \tag{5}
   \]
   and denominator \(\kappa\)-content \(1\).

Therefore for no algebraic specialization
\[
\kappa=\kappa_0
\]
can either projective slope chart acquire a ramification component on which the branch normal is constant, except if the chosen source itself leaves the live chart.

For \(c=(5,3)\), the only live-source failure is
\[
Q_\kappa(5,3)=49+\kappa=0,
\]
equivalently
\[
\kappa=-49.
\]

At this one value switch to
\[
\boxed{
c=(5,2).
}
\tag{6}
\]

Then
\[
Q_{-49}(5,2)=-10\ne0,
\]
and the source score is also nonzero:
\[
P_{-49}(5)-P_{-49}(2)=-30.
\]

Exact specialization at \(\kappa=-49\) again gives one degree-\(11\) ramification residual, and both finite and reciprocal slope tangential gcds are \(1\).

Hence:

\[
\boxed{
\text{for every rational }\kappa,
\text{ there exists one live source chord with no branch-line critical cylinder.}
}
\tag{7}
\]

Consequently, for every fixed rational cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
the live source chords supporting a one-port critical cylinder form a proper bounded-degree algebraic subset
\[
\boxed{
\mathcal E_{\rm line}(\kappa)
\subsetneq
\mathbf A^2_{x,y}.
}
\tag{8}
\]

This removes the possibility that a special cubic makes the entire source-chord plane exceptional.

---

## 1. Why the resultant coefficient gcd proves uniform specialization

A branch-line component at a specialized value \(\kappa_0\) forces a nonconstant common factor in \(q\) between
\[
H_{\kappa_0}(A,q)
\]
and the tangential-slope numerator.

Therefore their \(q\)-resultant must vanish identically as a polynomial in \(A\):
\[
\mathcal R(A,\kappa_0)\equiv0.
\]

That requires every coefficient of \(\mathcal R\), viewed as a polynomial in \(A\), to vanish at \(\kappa_0\).

For the finite chart those coefficient polynomials have gcd \(1\) in
\[
\mathbf Q[\kappa].
\]

So they have no common algebraic root.

The same is true in the reciprocal chart.

The denominator of the canceled resultant has coefficient gcd \(1\) in \(\kappa\), so there is no hidden entire-\(A\) specialization lost by the function-field normalization.

Thus no algebraic \(\kappa_0\) creates a branch-line component for source \((5,3)\) while that source remains live.

---

## 2. The \(\kappa=-49\) patch

For source
\[
(5,3),
\]
the source quadratic factor is
\[
Q_\kappa(5,3)=49+\kappa.
\]

At
\[
\kappa=-49
\]
the B09 source chart is not live.

Use source
\[
(5,2).
\]

At \(\kappa=-49\):

- source gap is \(3\ne0\);
- source score is \(-30\ne0\);
- source \(Q\)-factor is \(-10\ne0\);
- the cleared ramification numerator has one residual factor of total degree \(11\);
- in both projective slope charts the exact gcd of that residual with the tangential slope numerator has degree \(0\).

So the patch source has no branch-line critical component.

---

## 3. Consequence for heavy centers

Fix the cubic once and for all.

The source-port map from a physical center record to its chosen source chord is algebraic of bounded degree after the finite role split.

The branch-line exceptional center sector therefore lies over the proper bounded-degree source-chord locus
\[
\mathcal E_{\rm line}(\kappa).
\]

Thus a power-rich heavy-center family can no longer be dismissed as “possibly every center is branch-line exceptional”.

It must either:

1. contain a fixed-power subfamily of centers outside
   \[
   \mathcal E_{\rm line}(\kappa),
   \]
   where the high-dimensional one-port cylinder is absent entirely; or

2. concentrate a fixed-power subfamily on the proper algebraic source-chord carrier
   \[
   \mathcal E_{\rm line}(\kappa).
   \]

The latter is now an explicit lower-dimensional characteristic-zero center carrier and is the correct object for the existing carrier/provenance ledger.

---

## 4. Updated concentrated-branch status

For every fixed rational cubic:

- generic source chords: no one-port branch-line critical cylinder;
- genuinely two-port scalar critical surfaces: absent;
- vertical planes: root-private-small;
- score-bearing critical surfaces: absent by C08;
- generic fixed-output complete cross-label fibres: curve-scale.

Therefore the only remaining algebraic obstruction in the concentrated two-center branch is a heavy-center concentration on one proper bounded-degree source-chord exceptional locus.

The label-dispersed branches remain separate arithmetic residuals and are not declared spectrally paid.

No global status or handoff file is edited.
